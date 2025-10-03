import express from "express";
import {
  createAttivita,
  getAttivitaByAnagrafica,
  updateAttivita,
  deleteAttivita
} from "../controllers/attivitaProfessionaleController.js";

import { verifyUser, adminOnly } from "../middleware/authMiddlware.js";
import { setOrdineDb } from "../middleware/ordineDbMiddleware.js";

const router = express.Router({ mergeParams: true }); // 🔹 important pour récupérer ordreId et anagraficaId




// ------------------------------
// 🔹 AttivitaProfessionale
// ------------------------------
router.post("/", verifyUser, setOrdineDb,   createAttivita);
router.get("/", verifyUser, setOrdineDb,  getAttivitaByAnagrafica);
router.put("/:id", verifyUser, setOrdineDb,  updateAttivita);
router.delete("/:id", verifyUser, adminOnly, setOrdineDb, deleteAttivita);


export default router;
