import fs from "fs/promises";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isNonEmptyString = (value) =>
  typeof value === "string" && value.trim().length > 0;

const removeUploadedFile = (req) =>
  req.file ? fs.unlink(req.file.path).catch(() => {}) : Promise.resolve();

/* Register User */
export const register = async (req, res) => {
  try {
    // Only accept known fields: prevents setting friends, stats, _id, etc.
    const { firstName, lastName, email, password, location, occupation } =
      req.body;

    if (
      ![firstName, lastName, email, password].every(isNonEmptyString) ||
      !EMAIL_REGEX.test(email)
    ) {
      await removeUploadedFile(req);
      return res.status(400).json({ msg: "Invalid registration data" });
    }
    if (password.length < 6) {
      await removeUploadedFile(req);
      return res
        .status(400)
        .json({ msg: "Password must be at least 6 characters long" });
    }

    const alreadyExists = await User.exists({ email: email.toLowerCase() });
    if (alreadyExists) {
      await removeUploadedFile(req);
      return res.status(409).json({ msg: "Email is already registered" });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = new User({
      firstName,
      lastName,
      email,
      password: passwordHash,
      location: typeof location === "string" ? location : "",
      occupation: typeof occupation === "string" ? occupation : "",
      picturePath: req.file ? req.file.filename : "",
      viewedProfile: Math.floor(Math.random() * 1000),
      impressions: Math.floor(Math.random() * 1000),
    });
    const savedUser = await newUser.save();
    res.status(201).json({ user: savedUser });
  } catch (error) {
    await removeUploadedFile(req);
    console.error("register error:", error);
    res.status(500).json({ msg: "Could not register user" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!isNonEmptyString(email) || !isNonEmptyString(password)) {
      return res.status(400).json({ msg: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select(
      "+password"
    );
    const isMatch = user && (await bcrypt.compare(password, user.password));
    if (!isMatch) {
      return res.status(400).json({ msg: "Email or password is incorrect" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    });

    const friends = await User.find({ _id: { $in: user.friends } });
    const userJson = user.toJSON();
    userJson.friends = friends;

    return res.status(200).json({ token, user: userJson });
  } catch (error) {
    console.error("login error:", error);
    res.status(500).json({ msg: "Could not log in" });
  }
};
