import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomUUID } from "node:crypto";
import type { RowDataPacket } from "mysql2";
import { pool } from "../config/mysql.js";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";
import { toPublicUser, type UserRow } from "../models/user.model.js";

type Row = UserRow & RowDataPacket;

const signToken = (id: string) => jwt.sign({ sub: id }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });

async function findByEmail(email: string) {
  const [rows] = await pool.query<Row[]>("SELECT * FROM users WHERE email = ? LIMIT 1", [email]);
  return rows[0];
}

export async function findUserById(id: string) {
  const [rows] = await pool.query<Row[]>("SELECT * FROM users WHERE id = ? LIMIT 1", [id]);
  return rows[0];
}

export async function register(input: { name?: string; email?: string; password?: string }) {
  const { name, email, password } = input;
  if (!name || !email || !password) throw new AppError(400, "Name, email and password are required");
  if (password.length < 6) throw new AppError(400, "Password must be at least 6 characters");

  const normalized = email.toLowerCase().trim();
  if (await findByEmail(normalized)) throw new AppError(409, "Email already registered");

  const id = randomUUID();
  await pool.query("INSERT INTO users (id, name, email, password_hash) VALUES (?, ?, ?, ?)", [
    id,
    name.trim(),
    normalized,
    await bcrypt.hash(password, 10),
  ]);

  const user = (await findUserById(id))!;
  return { token: signToken(id), user: toPublicUser(user) };
}

export async function login(input: { email?: string; password?: string }) {
  const user = await findByEmail(String(input.email ?? "").toLowerCase().trim());
  if (!user || !(await bcrypt.compare(String(input.password ?? ""), user.password_hash)))
    throw new AppError(401, "Invalid email or password");
  return { token: signToken(user.id), user: toPublicUser(user) };
}

export async function getProfile(userId: string) {
  const user = await findUserById(userId);
  if (!user) throw new AppError(404, "User not found");
  return toPublicUser(user);
}
