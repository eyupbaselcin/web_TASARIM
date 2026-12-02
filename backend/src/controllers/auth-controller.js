import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { User } from "../models/user-model.js";

function badRequest(res, message) {
  return res.status(400).json({ error: { message } });
}

function isFilled(value) {
  return typeof value === "string" && value.trim() !== "";
}

// ─── POST /auth/register ────────────────────────────────────────────────────
export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body ?? {};

    if (!isFilled(name) || !isFilled(email) || typeof password !== "string" || password === "") {
      return badRequest(res, "name, email and password are required");
    }
    if (password.length < 6) {
      return badRequest(res, "Password must be at least 6 characters");
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (await User.findOne({ email: normalizedEmail })) {
      return res.status(409).json({ error: { message: "Email already registered" } });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email: normalizedEmail, passwordHash });
    res.status(201).json(user);
  } catch (err) {
    if (err.code === 11000) { // aynı anda iki kayıt: unique index yakalar
      return res.status(409).json({ error: { message: "Email already registered" } });
    }
    if (err.name === "ValidationError") return badRequest(res, err.message);
    next(err);
  }
}

// ─── POST /auth/login ───────────────────────────────────────────────────────
const INVALID_LOGIN = "Invalid email or password";

export async function login(req, res, next) {
  try {
    // 1. Body'den email ve password
    const { email, password } = req.body ?? {};
    const invalid = () => res.status(401).json({ error: { message: INVALID_LOGIN } });

    // Metin değilse ({ "$ne": null } gibi) sorguya hiç sokma
    if (!isFilled(email) || typeof password !== "string") return invalid();

    // 2. E-postayla kullanıcıyı bul  3. Yoksa → 401
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user) return invalid();

    // 4. Parolayı kayıtlı hash'le karşılaştır → uymuyorsa 401 (aynı mesaj)
    const dogru = await bcrypt.compare(password, user.passwordHash);
    if (!dogru) return invalid();

    // 5. Token imzala: payload'da sadece sub = kullanıcının _id'si
    const token = jwt.sign(
      { sub: user._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN },
    );

    // 6. 200 ile { token, user }
    res.json({ token, user });
  } catch (err) {
    next(err);
  }
}

// ─── GET /auth/me ───────────────────────────────────────────────────────────
export async function me(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.user.id)) {
      return res.status(401).json({ error: { message: "Unauthorized" } });
    }
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(401).json({ error: { message: "Unauthorized" } });
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
}
