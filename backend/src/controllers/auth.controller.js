import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import prisma from "../prisma/client.js";

const refreshTokenStore = new Set();

/**
 * Validate an email address format.
 * @param {string} email Email to validate.
 * @returns {boolean} True when email looks valid.
 */
const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).toLowerCase());

/**
 * Validate a password length requirement.
 * @param {string} password Password to validate.
 * @returns {boolean} True when password meets requirements.
 */
const isValidPassword = (password) =>
  typeof password === "string" && password.length >= 8;

/**
 * Validate a username requirement.
 * @param {string} username Username to validate.
 * @returns {boolean} True when username meets requirements.
 */
const isValidUsername = (username) =>
  typeof username === "string" && username.trim().length >= 3;

/**
 * Create a signed access token for a user.
 * @param {{ id: number, email: string, username: string }} user User payload.
 * @returns {string} JWT access token.
 */
const createAccessToken = (user) =>
  jwt.sign(user, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d"
  });

/**
 * Create a signed refresh token for a user.
 * @param {{ id: number, email: string, username: string }} user User payload.
 * @returns {string} JWT refresh token.
 */
const createRefreshToken = (user) =>
  jwt.sign(user, process.env.JWT_SECRET, {
    expiresIn: "30d"
  });

/**
 * Register a new user.
 * @param {import("express").Request} req Express request.
 * @param {import("express").Response} res Express response.
 * @param {import("express").NextFunction} next Next function.
 * @returns {Promise<void>}
 */
const register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    if (!isValidUsername(username) || !isValidEmail(email) || !isValidPassword(password)) {
      res.status(400).json({ message: "Invalid registration details" });
      return;
    }

    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { username }]
      }
    });

    if (existingUser) {
      res.status(409).json({ message: "User already exists" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({
      data: {
        username: username.trim(),
        email: email.toLowerCase(),
        password: hashedPassword
      },
      select: {
        id: true,
        username: true,
        email: true,
        createdAt: true
      }
    });

    res.status(201).json({ user });
  } catch (error) {
    next(error);
  }
};

/**
 * Login a user and issue JWTs.
 * @param {import("express").Request} req Express request.
 * @param {import("express").Response} res Express response.
 * @param {import("express").NextFunction} next Next function.
 * @returns {Promise<void>}
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!isValidEmail(email) || !isValidPassword(password)) {
      res.status(400).json({ message: "Invalid login details" });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() }
    });

    if (!user) {
      res.status(401).json({ message: "Invalid credentials" });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      res.status(401).json({ message: "Invalid credentials" });
      return;
    }

    const payload = { id: user.id, email: user.email, username: user.username };
    const accessToken = createAccessToken(payload);
    const refreshToken = createRefreshToken(payload);

    refreshTokenStore.add(refreshToken);

    res.json({
      accessToken,
      refreshToken,
      user: payload
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Logout by invalidating refresh token.
 * @param {import("express").Request} req Express request.
 * @param {import("express").Response} res Express response.
 * @param {import("express").NextFunction} next Next function.
 * @returns {Promise<void>}
 */
const logout = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      res.status(400).json({ message: "Refresh token required" });
      return;
    }

    refreshTokenStore.delete(refreshToken);
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
};

/**
 * Get the currently authenticated user.
 * @param {import("express").Request} req Express request.
 * @param {import("express").Response} res Express response.
 * @param {import("express").NextFunction} next Next function.
 * @returns {Promise<void>}
 */
const me = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { id: true, username: true, email: true, createdAt: true }
    });

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    res.json({ user });
  } catch (error) {
    next(error);
  }
};

export { login, logout, me, register };
