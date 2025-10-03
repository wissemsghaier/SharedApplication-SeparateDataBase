import express from "express";
import {
  createAbilitazione,
  getAbilitazioniByAnagrafica,
  updateAbilitazione,
  deleteAbilitazione
} from "../controllers/abilitazioniController.js";

import { verifyUser, adminOnly } from "../middleware/authMiddlware.js";
import { setOrdineDb } from "../middleware/ordineDbMiddleware.js";


const router = express.Router({ mergeParams: true }); // 🔹 important pour récupérer ordreId et anagraficaId

// ------------------------------
// 🔹 Abilitazioni
// ------------------------------
router.post("/", verifyUser,setOrdineDb,  createAbilitazione);
router.get("/", verifyUser,setOrdineDb,  getAbilitazioniByAnagrafica);
router.put("/:id", verifyUser,setOrdineDb,  updateAbilitazione);
router.delete("/:id", verifyUser, adminOnly,setOrdineDb,  deleteAbilitazione);



export default router;
