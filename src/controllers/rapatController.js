import * as RapatModel from "../models/rapatModel.js";
import prisma from "../config/db.js";

// GET ALL
export const getAllRapat = async (req, res) => {
  try {
    const data = await RapatModel.getAllRapat();

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET BY ID
export const getRapatById = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await RapatModel.getRapatById(id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Rapat tidak ditemukan",
      });
    }

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// CREATE
export const createRapat = async (req, res) => {
  try {
    const data = await RapatModel.createRapat(req.body);

    res.status(201).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE
export const updateRapat = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await RapatModel.updateRapat(id, req.body);

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE
export const deleteRapat = async (req, res) => {
  try {
    const { id } = req.params;

    await RapatModel.deleteRapat(id);

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// BULK CREATE — simpan banyak rapat sekaligus (satu bahan rapat = banyak baris)
export const createRapatBulk = async (req, res) => {
  try {
    // payload: { rows: [{ id_user, id_usulan, kondisi, catatan, keterangan, status }] }
    const { rows } = req.body;

    if (!Array.isArray(rows) || rows.length === 0) {
      return res.status(400).json({ success: false, message: "rows wajib berupa array dan tidak boleh kosong" });
    }

    const created = await prisma.$transaction(
      rows.map((r) => {
        // Gabungkan catatan dan ket dengan separator |||
        const combinedCatatan = `${r.catatan || ""}|||${r.ket || ""}`;
        
        return prisma.rapat.create({
          data: {
            kondisi: r.kondisi || "",
            catatan: combinedCatatan,
            keterangan: r.keterangan || "",
            status: r.status || "draft",
            user: { connect: { id_user: Number(r.id_user) } },
            usulan: { connect: { id_usulan: Number(r.id_usulan) } },
          },
        });
      })
    );

    res.status(201).json({ success: true, data: created });
  } catch (error) {
    console.error("ERROR BULK CREATE RAPAT:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🔥 GET BY USULAN (FIX ERROR TOTAL)
export const getRapatByUsulan = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await prisma.rapat.findMany({
      where: {
        id_usulan: Number(id),
      },
      orderBy: {
        id_rapat: "desc", // ✅ FIX (bukan createdAt)
      },
    });

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GROUPED GET — Ambil data grup per keterangan (session: materiRapat|tanggal)
export const getRapatGrouped = async (req, res) => {
  try {
    const rapats = await prisma.rapat.findMany({
      include: {
        usulan: true,
        user: true,
      },
      orderBy: { id_rapat: "desc" },
    });

    // Grouping manually in node
    const grouped = {};

    rapats.forEach((r) => {
      const key = r.keterangan || "No Session";
      if (!grouped[key]) {
        // extract materiRapat and tanggal from keterangan
        // format expected: "materiRapat|tanggal|idSession"
        // if no format, fallback
        const parts = key.split("|");
        const materiRapat = parts[0] || "Tidak ada judul";
        const tanggal = parts[1] || "";
        const idSession = parts[2] || key;

        grouped[key] = {
          id: idSession, // use idSession or key as ID
          tanggal,
          materiRapat,
          status: r.status,
          createdAt: new Date().toISOString(), // stub
          keteranganRaw: key,
          rows: [],
        };
      }

      // override status if needed (we take the status of the first found)
      if (r.status !== "draft") {
         grouped[key].status = r.status;
      }

      // Pisahkan catatan dan ket dari separator |||
      const partsCatatan = (r.catatan || "").split("|||");
      const catatanReal = partsCatatan[0] || "";
      const ketReal = partsCatatan.length > 1 ? partsCatatan[1] : "";

      grouped[key].rows.push({
        id_rapat: r.id_rapat,
        no: grouped[key].rows.length + 1,
        usulanId: r.id_usulan ? String(r.id_usulan) : "",
        esl: r.usulan?.esl || "",
        jabatan: r.usulan?.jabatan || "",
        namaPktGolNrpNip: r.usulan?.nama ? `${r.usulan.nama} / ${r.usulan.pangkatGol} / ${r.usulan.nrpNip}` : "",
        kondisi: r.kondisi || "",
        jabatanUsulan: r.usulan?.jabatanUsulan || "",
        catatan: catatanReal,
        ket: ketReal,
      });
    });

    const result = Object.values(grouped).sort((a,b) => b.id.localeCompare(a.id));

    res.json({ success: true, data: result });
  } catch (error) {
    console.error("ERROR GROUPED RAPAT:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteRapatBySession = async (req, res) => {
  try {
    const { key } = req.params;
    const decodedKey = decodeURIComponent(key);

    await prisma.rapat.deleteMany({
      where: {
        keterangan: decodedKey,
      },
    });

    res.json({ success: true, message: "Session rapat dihapus" });
  } catch (error) {
    console.error("ERROR DELETE RAPAT BY SESSION:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateRapatStatusBySession = async (req, res) => {
  try {
    const { key, status } = req.body;

    await prisma.rapat.updateMany({
      where: {
        keterangan: key,
      },
      data: {
        status,
      },
    });

    res.json({ success: true, message: "Status session rapat berhasil diupdate" });
  } catch (error) {
    console.error("ERROR UPDATE STATUS BY SESSION:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
