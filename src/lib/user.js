import bcrypt from "bcryptjs";
import { query } from "./db.js";

export async function getUserByEmail(email) {
  const users = await query("SELECT * FROM users WHERE email = ?", [email]);
  return users[0];
}

export async function createUser(name, email, password) {
  const hashed = await bcrypt.hash(password, 10);
  return query("INSERT INTO users (name, email, password) VALUES (?, ?, ?)", [
    name,
    email,
    hashed,
  ]);
}