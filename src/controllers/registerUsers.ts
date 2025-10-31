import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import User from "../models/User.ts";

const registerUser = async (req: Request, res: Response) => {
  try {
    const { username, password, referralUsername } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        status: "ERROR",
        message: "username and password are required",
      });
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({
        status: "ERROR",
        message: "Username already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userCount = await User.countDocuments();

    if (userCount === 0) {
      const newUser = new User({
        username,
        password: hashedPassword,
        referralUsername: null,
      });

      await newUser.save();

      return res.status(201).json({
        status: "OK",
        message: "First user registered successfully (no referral needed)",
        user: { username: newUser.username, referredBy: null },
      });
    }

    if (!referralUsername) {
      return res.status(400).json({
        status: "ERROR",
        message: "Referral username is required for registration",
      });
    }

    const referralUser = await User.findOne({ username: referralUsername });
    if (!referralUser) {
      return res.status(400).json({
        status: "ERROR",
        message: "Referral username not found in database",
      });
    }

    const newUser = new User({
      username,
      password: hashedPassword,
      referralUsername, 
    });

    await newUser.save();

    return res.status(201).json({
      status: "OK",
      message: "User registered successfully",
      user: { username: newUser.username, referredBy: referralUsername },
    });

  } catch (error) {
    console.error("Error registering user:", error);
    return res.status(500).json({
      status: "ERROR",
      message: "Failed to register user",
    });
  }
};

export default registerUser;
