import express from "express";
import {
  getAllRapat,
  getRapatById,
  createRapat,
  createRapatBulk,
  updateRapat,
  deleteRapat,
  getRapatByUsulan,
  getRapatGrouped,
  deleteRapatBySession,
  updateRapatStatusBySession,
} from "../controllers/rapatController.js";

const router = express.Router();

// ================= STANDARD =================
router.get("/rapats/grouped", getRapatGrouped);
router.get("/rapats", getAllRapat);
router.get("/rapats/:id", getRapatById);
router.post("/rapats", createRapat);
router.post("/rapats/bulk", createRapatBulk);
router.put("/rapats/statusBySession", updateRapatStatusBySession);
router.put("/rapats/:id", updateRapat);
router.delete("/rapats/session/:key", deleteRapatBySession);
router.delete("/rapats/:id", deleteRapat);

// ================= FILTER BY USULAN =================
router.get("/rapats/usulan/:id", getRapatByUsulan);

export default router;