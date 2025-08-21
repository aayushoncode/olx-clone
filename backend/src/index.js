/** @format */
import express from "express";
import mongoose from "mongoose";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import path from "path";
import "dotenv/config";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import user_routes from "./routes/userRoutes.js";
import { connectDb } from "./db/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";

// Initialize Express app
const app = express();
app.use(
  cors({
    origin: "http://localhost:8080", // frontend URL
    credentials: true, // allow cookies
  })
);
app.use(express.json());

// Set up Cloudinary configuration from environment variables
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

connectDb();

// routes
app.use(cookieParser());

app.use("/api/users", user_routes);

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
