

import express from "express";
import {
  createContatto,
  getContattiByAnagrafica,
  updateContatto,
  deleteContatto
} from "../controllers/contattiController.js";

import { verifyUser, adminOnly } from "../middleware/authMiddlware.js";
import { setOrdineDb } from "../middleware/ordineDbMiddleware.js";

const router = express.Router({ mergeParams: true }); // 🔹 important pour récupérer ordreId et anagraficaId




// ------------------------------
// 🔹 Contatti
// ------------------------------
router.post("/", verifyUser, setOrdineDb,  createContatto);
router.get("/", verifyUser, setOrdineDb ,  getContattiByAnagrafica);
router.put("/:id", verifyUser,  setOrdineDb,  updateContatto);
router.delete("/:id", verifyUser, setOrdineDb, adminOnly, deleteContatto);


export default router;
