import { Router } from "express";

const product_route = Router()


// Product APIs

// GET all products with filtering options
product_route.get('/api/products', async (req, res) => {
  try {
    const { category, minPrice, maxPrice, condition, location, sort } = req.query;
    const filter = {};

    // Apply filters based on query parameters
    if (category && category !== 'All Categories') {
      filter.category = category;
    }
    if (minPrice) {
      filter.price = { ...filter.price, $gte: parseInt(minPrice) };
    }
    if (maxPrice) {
      filter.price = { ...filter.price, $lte: parseInt(maxPrice) };
    }
    if (condition && condition !== 'All Conditions') {
      filter.condition = condition;
    }
    if (location) {
      filter.location = { $regex: new RegExp(location, 'i') }; // Case-insensitive location search
    }

    let query = Product.find(filter).populate('postedBy', 'name phone'); // Populate user data

    // Apply sorting
    if (sort === 'newest') {
      query = query.sort({ postedDate: -1 });
    }

    const products = await query.exec();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving products', error: error.message });
  }
});



// GET a single product by ID
product_route.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('postedBy', 'name phone');
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    // Increment view count
    product.views += 1;
    await product.save();
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving product', error: error.message });
  }
});


// POST a new product listing (protected route)
product_route.post('/api/products', protect, upload.array('images', 5), async (req, res) => {
  try {
    const { title, price, description, category, condition, location,discount } = req.body;
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'Please upload at least one image.' });
    }

    // Upload images to Cloudinary
    const uploadPromises = req.files.map(file => {
      return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream({ resource_type: 'auto' }, (error, result) => {
          if (error) {
            console.error("Cloudinary upload error:", error);
            return reject(new Error('Image upload failed.'));
          }
          resolve(result.secure_url);
        }).end(file.buffer);
      });
    });

    const imageUrls = await Promise.all(uploadPromises);

    const newProduct = new Product({
      title,
      price,
      description,
      category,
      discount,
      condition,
      location,
      images: imageUrls,
      postedBy: req.user._id, // Associate the product with the logged-in user
    });

    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: 'Error creating product', error: error.message });
  }
});


// DELETE a product listing (protected route)
product_route.delete('/api/products/:id', protect, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check if the logged-in user is the owner of the product
    if (product.postedBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to delete this product' });
    }

    await product.deleteOne(); // Use deleteOne() to avoid deprecated method warning
    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product', error: error.message });
  }
});

