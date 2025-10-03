// routes/anagraficaRoutes.js
import express from "express";
import {
  createAnagrafica,
  getAnagraficaByOrdine,
  getAnagraficaById,
  updateAnagrafica,
  deleteAnagrafica,
  getAnagraficaWithSubTables,
} from "../controllers/anagraficaController.js";

import { verifyUser, adminOnly } from "../middleware/authMiddlware.js";
import { setOrdineDb } from "../middleware/ordineDbMiddleware.js";

const router = express.Router({ mergeParams: true }); // important pour récupérer ordreId et anagraficaId

// 🔹 CRUD routes avec middleware tenantDb
router.post("/", verifyUser,setOrdineDb,  createAnagrafica);
router.get("/", verifyUser,setOrdineDb, getAnagraficaByOrdine);
router.get("/:id", verifyUser,setOrdineDb, getAnagraficaById);
router.put("/:id", verifyUser,setOrdineDb, updateAnagrafica);
router.delete("/:id", verifyUser, adminOnly,setOrdineDb,  deleteAnagrafica);
router.get("/:id/view", verifyUser,setOrdineDb,  getAnagraficaWithSubTables);

export default router;
