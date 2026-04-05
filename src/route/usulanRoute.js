import express from "express";
import {
  getAllUsulan,
  getUsulanById,
  createUsulan,
  updateUsulan,
  deleteUsulan,
} from "../controllers/usulanController.js";

const router = express.Router();

router.get("/usulans", getAllUsulan);
router.get("/usulans/:id", getUsulanById);
router.post("/usulans", createUsulan);
router.put("/usulans/:id", updateUsulan);
router.delete("/usulans/:id", deleteUsulan);

export default router;
