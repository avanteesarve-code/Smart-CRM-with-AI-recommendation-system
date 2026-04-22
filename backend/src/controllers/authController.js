import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { createHttpError } from "../utils/httpError.js";
import { createAccessToken } from "../utils/jwt.js";

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    throw createHttpError(400, "Name, email, and password are required.");
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    throw createHttpError(409, "A user with this email already exists.");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email,
    passwordHash
  });

  const token = createAccessToken(user);

  return res.status(201).json({
    message: "User registered successfully.",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email
    }
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw createHttpError(400, "Email and password are required.");
  }

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    throw createHttpError(401, "Invalid email or password.");
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    throw createHttpError(401, "Invalid email or password.");
  }

  const token = createAccessToken(user);

  return res.json({
    message: "Login successful.",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email
    }
  });
});

export const profile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.sub).select("-passwordHash");

  if (!user) {
    throw createHttpError(404, "User not found.");
  }

  return res.json(user);
});
