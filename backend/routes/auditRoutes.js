import express from "express";
import { verifyUser } from "../middleware/authMiddlware.js";
import { getAuditLogs, getLogsByAnagraficaId } from "../controllers/auditController.js";
import { setOrdineDb } from "../middleware/ordineDbMiddleware.js";


const router = express.Router();

// GET /api/audit => récupère les derniers logs des tables liées à anagrafica
router.get(
  "/ordini/:ordineId/logs",
  verifyUser,
  setOrdineDb,
  getAuditLogs
);

// 🔹 Logs pour une anagrafica spécifique dans un Ordine
router.get(
  "/ordini/:ordineId/anagrafica/:anagraficaId/logs",
  verifyUser,
  setOrdineDb,
  getLogsByAnagraficaId
);

export default router;
