import prisma from "../config/db.js";

// ================= GET ALL =================
export const getAllUsulan = async () => {
  const data = await prisma.usulan.findMany({
    include: {
      user: true,
      _count: {
        select: { rapat: true }
      }
    },
    orderBy: { id_usulan: "desc" }
  });

  return data.map(item => ({
    ...item,
    jumlahRapat: item._count ? item._count.rapat : 0
  }));
};

// ================= GET BY ID =================
export const getUsulanById = async (id) => {
  const item = await prisma.usulan.findUnique({
    where: { id_usulan: Number(id) },
    include: {
      user: true,
      _count: {
        select: { rapat: true }
      }
    }
  });

  if (!item) return null;

  return {
    ...item,
    jumlahRapat: item._count ? item._count.rapat : 0
  };
};

// ================= CREATE =================
export const createUsulan = async (data) => {

  if (!data.id_user) {
    throw new Error("id_user wajib dikirim");
  }

  return await prisma.usulan.create({
    data: {
      user: {
        connect: {
          id_user: Number(data.id_user)
        }
      },
      esl: data.esl || null,
      jabatan: data.jabatan,
      nama: data.nama,
      jenisPegawai: data.jenisPegawai,
      pangkatGol: data.pangkatGol,
      jabatanUsulan: data.jabatanUsulan,
      nrpNip: data.nrpNip || null,
      keterangan: data.keterangan || null,
      dokumen: data.dokumen || null,
      status: data.status || "DIAJUKAN"
    }
  });
};

// ================= UPDATE =================
export const updateUsulan = async (id, data) => {

  return await prisma.usulan.update({
    where: { id_usulan: Number(id) },
    data: {
      esl: data.esl,
      jabatan: data.jabatan,
      nama: data.nama,
      jenisPegawai: data.jenisPegawai,
      pangkatGol: data.pangkatGol,
      jabatanUsulan: data.jabatanUsulan,
      nrpNip: data.nrpNip,
      keterangan: data.keterangan,
      dokumen: data.dokumen,
      status: data.status
    }

  });

};

// ================= DELETE =================
export const deleteUsulan = async (id) => {
  return await prisma.usulan.delete({
    where: { id_usulan: Number(id) }
  });
};