import prisma from "../config/db.js"
import bcrypt from "bcrypt"

export const findUserByNip = async (nip) => {
  return await prisma.user.findUnique({
    where: { nip }
  })
}
