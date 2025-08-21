import bcrypt from "bcryptjs";
import mongoose from "mongoose";


// Define the Mongoose schema for a user
const userSchema = new mongoose.Schema({
  name: {
    type: String,
   
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
   
  },
  joinedDate: {
    type: Date,
    default: Date.now,
  },
});

// Hash the password before saving the user
userSchema.pre('save', async function(next) {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

export const UserModel = mongoose.model('User', userSchema);


