import express from "express";
import {
  createSettore,
  getSettoriByAlbo,
  updateSettore,
  deleteSettore,
} from "../controllers/settoriController.js";

import { verifyUser, adminOnly } from "../middleware/authMiddlware.js";
import { setOrdineDb } from "../middleware/ordineDbMiddleware.js";

const router = express.Router({ mergeParams: true }); // 🔹 important pour récupérer ordreId et anagraficaId

// ------------------------------
// 🔹 Settori
// ------------------------------


// Settori liés à un Albo
router.post("/", verifyUser, setOrdineDb , createSettore);
router.get("/", verifyUser, setOrdineDb,  getSettoriByAlbo);

// CRUD direct sur Settore
router.put("/:id", verifyUser, setOrdineDb,  updateSettore);
router.delete("/:id", verifyUser, adminOnly, setOrdineDb, deleteSettore);



export default router;
