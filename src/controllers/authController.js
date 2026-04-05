import jwt from "jsonwebtoken";
import { findUserByNip } from "../models/authModel.js";

// ======================
// LOGIN
// ======================
export const login = async (req, res) => {
  try {
    const { nip, password } = req.body;

    if (!nip || !password) {
      return res.status(400).json({
        message: "NIP dan password wajib diisi",
      });
    }

    const user = await findUserByNip(nip);

    if (!user) {
      return res.status(404).json({
        message: "User tidak ditemukan",
      });
    }

    // sementara masih plain text
    if (password !== user.password) {
      return res.status(401).json({
        message: "Password salah",
      });
    }

    const token = jwt.sign(
      {
        id: user.id_user,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login berhasil",
      token,
      user: {
        id: user.id_user,
        nama: user.nama_pegawai,
        nip: user.nip,
        role: user.role,
        jabatan: user.jabatan,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================
// LOGOUT
// ======================
export const logout = async (req, res) => {
  try {
    res.json({
      message: "Logout berhasil",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};