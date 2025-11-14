/** @format */

import { strict } from "assert";
import { UserModel } from "../model/userModel.js";
import jwt from "jsonwebtoken";
export const createUser = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    const userExists = await UserModel.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await UserModel.create({ name, email, password, phone });

    if (user) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: "1h",
      });
      return res
        .status(201)
        .cookie("olx", token, {
          httpOnly: true, // prevents client-side JS access
          secure: process.env.NODE_ENV === "production", // secure only in prod (HTTPS)
          sameSite: "none", // CSRF protection
          maxAge: 6 * 24 * 60 * 60 * 1000, // 6 days
        })
        .json({
          _id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          message: "user created successfully",
          token,
          status: true,
        });
    } else {
      res.status(400).json({ message: "Invalid user data" });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error registering user", error: error.message });
  }
};
export const getMyProfile = async (req, res) => {};
