import prisma from "../config/db.js";

// GET ALL
export const getAllRapat = async () => {
  return await prisma.rapat.findMany({
    orderBy: {
      id_rapat: "desc", // ✅ FIX (tidak pakai createdAt)
    },
  });
};

// GET BY ID
export const getRapatById = async (id) => {
  return await prisma.rapat.findUnique({
    where: {
      id_rapat: Number(id),
    },
  });
};

// CREATE
export const createRapat = async (data) => {
  return await prisma.rapat.create({
    data: {
      kondisi: data.kondisi,
      catatan: data.catatan,
      keterangan: data.keterangan,
      status: data.status,

      user: {
        connect: { id_user: Number(data.id_user) },
      },
      usulan: {
        connect: { id_usulan: Number(data.id_usulan) },
      },
    },
  });
};

// UPDATE
export const updateRapat = async (id, data) => {
  return await prisma.rapat.update({
    where: {
      id_rapat: Number(id),
    },
    data,
  });
};

// DELETE
export const deleteRapat = async (id) => {
  return await prisma.rapat.delete({
    where: {
      id_rapat: Number(id),
    },
  });
};