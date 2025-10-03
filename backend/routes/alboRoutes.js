import express from "express";
import {
  createAlbo,
  getAlboByAnagrafica,
  updateAlbo,
  deleteAlbo
} from "../controllers/alboController.js";
import settoriRoutes from "./settoriRoutes.js"; // ✅ imbriqué ici

import { verifyUser, adminOnly } from "../middleware/authMiddlware.js";
import { setOrdineDb } from "../middleware/ordineDbMiddleware.js";

const router = express.Router({ mergeParams: true }); // 🔹 important pour récupérer ordreId et anagraficaId



// ------------------------------
// 🔹 Albo
// ------------------------------
router.post("/", verifyUser,setOrdineDb,   createAlbo);
router.get("/", verifyUser, setOrdineDb ,  getAlboByAnagrafica);
router.put("/:id", verifyUser, setOrdineDb,   updateAlbo);
router.delete("/:id", verifyUser, setOrdineDb, adminOnly, deleteAlbo);

// 🔹 Settori imbriqués sous chaque Albo
router.use("/:alboId/settori", settoriRoutes);

export default router;