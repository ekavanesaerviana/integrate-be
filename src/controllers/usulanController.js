import * as UsulanModel from "../models/usulanModel.js";

// ================= GET ALL =================
export const getAllUsulan = async (req, res) => {

  try {

    const usulan = await UsulanModel.getAllUsulan();

    res.status(200).json({
      success: true,
      message: "Data usulan berhasil diambil",
      data: usulan
    });

  } catch (error) {

    console.error("ERROR GET USULAN:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

// ================= GET BY ID =================
export const getUsulanById = async (req, res) => {

  try {

    const { id } = req.params;

    const usulan = await UsulanModel.getUsulanById(id);

    if (!usulan) {
      return res.status(404).json({
        success: false,
        message: "Usulan tidak ditemukan"
      });
    }

    res.status(200).json({
      success: true,
      data: usulan
    });

  } catch (error) {

    console.error("ERROR DETAIL USULAN:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

// ================= CREATE =================
export const createUsulan = async (req, res) => {

  try {

    const usulan = await UsulanModel.createUsulan(req.body);

    res.status(201).json({
      success: true,
      message: "Usulan berhasil ditambahkan",
      data: usulan
    });

  } catch (error) {

    console.error("ERROR CREATE USULAN:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

// ================= UPDATE =================
export const updateUsulan = async (req, res) => {

  try {

    const { id } = req.params;

    // Filter field yang boleh diupdate
    const {
      esl,
      jabatan,
      nama,
      jenisPegawai,
      pangkatGol,
      jabatanUsulan,
      nrpNip,
      keterangan,
      dokumen,
      status
    } = req.body;

    const dataUpdate = {
      esl,
      jabatan,
      nama,
      jenisPegawai,
      pangkatGol,
      jabatanUsulan,
      nrpNip,
      keterangan,
      dokumen,
      status
    };

    const usulan = await UsulanModel.updateUsulan(id, dataUpdate);

    res.status(200).json({
      success: true,
      message: "Usulan berhasil diperbarui",
      data: usulan
    });

  } catch (error) {

    console.error("ERROR UPDATE USULAN:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

// ================= DELETE =================
export const deleteUsulan = async (req, res) => {

  try {

    const { id } = req.params;

    await UsulanModel.deleteUsulan(id);

    res.status(200).json({
      success: true,
      message: "Usulan berhasil dihapus"
    });

  } catch (error) {

    console.error("ERROR DELETE USULAN:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};