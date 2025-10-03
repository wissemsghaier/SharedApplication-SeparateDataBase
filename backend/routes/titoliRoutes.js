import express from "express";
import {
  createTitolo,
  getTitoliByAnagrafica,
  updateTitolo,
  deleteTitolo
} from "../controllers/titoliController.js";

import { verifyUser, adminOnly } from "../middleware/authMiddlware.js";
import { setOrdineDb } from "../middleware/ordineDbMiddleware.js";

const router = express.Router({ mergeParams: true }); // 🔹 important pour récupérer ordreId et anagraficaId





// ------------------------------
// 🔹 Titoli
// ------------------------------
router.post("/", verifyUser, setOrdineDb,   createTitolo);
router.get("/", verifyUser,  setOrdineDb, getTitoliByAnagrafica);
router.put("/:id", verifyUser, setOrdineDb,   updateTitolo);
router.delete("/:id", verifyUser, adminOnly, setOrdineDb,  deleteTitolo);


export default router;
