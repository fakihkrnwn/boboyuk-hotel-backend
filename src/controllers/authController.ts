import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import prisma from "../prisma/client";

const SECRET_KEY = process.env.JWT_SECRET || "secret_key";

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;

    // Cek apakah user ada
    const user = await prisma.user.findUnique({ where: { username } });
    if (!user) {
      res.status(401).json({ message: "Invalid credentials" });
      return;
    }

    // Verifikasi password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      res.status(401).json({ message: "Invalid credentials" });
      return;
    }

    // Buat JWT token
    const token = jwt.sign({ username: user.username, role: user.role, email: user.email }, SECRET_KEY, { expiresIn: "7d" });

    // Kirim data user + token agar NextAuth bisa menggunakannya
    res.json({
      username: user.username,
      role: user.role,
      token, // JWT untuk sesi login
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, name, email, phone, password } = req.body;

    // Cek apakah username atau email sudah digunakan
    const existingUser = await prisma.user.findFirst({
      where: { OR: [{ username }, { email }] },
    });

    if (existingUser) {
      res.status(400).json({ message: "Username atau email sudah terdaftar" });
      return;
    }

    // Hash password sebelum menyimpan ke database
    const hashedPassword = await bcrypt.hash(password, 10);

    // Simpan user baru
    const newUser = await prisma.user.create({
      data: {
        username,
        name,
        email,
        phone,
        password: hashedPassword,
        role: "USER", // Default role USER
      },
    });

    res.status(201).json({ message: "Registrasi berhasil", user: { username, email, role: newUser.role } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
