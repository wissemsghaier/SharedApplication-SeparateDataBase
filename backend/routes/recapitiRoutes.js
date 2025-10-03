


import express from "express";
import {
  createRecapito,
  getRecapitiByAnagrafica,
  updateRecapito,
  deleteRecapito
} from "../controllers/recapitiController.js";


import { verifyUser, adminOnly } from "../middleware/authMiddlware.js";
import { setOrdineDb } from "../middleware/ordineDbMiddleware.js";

const router = express.Router({ mergeParams: true }); // 🔹 important pour récupérer ordreId et anagraficaId

// CRUD lié à une anagrafica
router.post("/", verifyUser, setOrdineDb, createRecapito);
router.get("/", verifyUser, setOrdineDb,  getRecapitiByAnagrafica);
router.put("/:id", verifyUser, setOrdineDb,  updateRecapito);
router.delete("/:id", verifyUser, adminOnly, setOrdineDb, deleteRecapito);

export default router;
