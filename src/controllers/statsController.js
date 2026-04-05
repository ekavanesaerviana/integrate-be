import prisma from "../config/db.js";

// GET /stats — ringkasan data untuk dashboard
export const getStats = async (req, res) => {
  try {
    const totalUsulan = await prisma.usulan.count();

    const diajukan = await prisma.usulan.count({
      where: { status: "DIAJUKAN" },
    });

    const disetujui = await prisma.usulan.count({
      where: { status: "DISETUJUI" },
    });

    const ditolak = await prisma.usulan.count({
      where: { status: "DITOLAK" },
    });

    const totalRapat = await prisma.rapat.count();

    res.json({
      success: true,
      data: {
        totalUsulan,
        diajukan,
        disetujui,
        ditolak,
        totalRapat,
      },
    });
  } catch (error) {
    console.error("ERROR STATS:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
