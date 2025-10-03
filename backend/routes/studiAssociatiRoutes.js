import express from "express";
import {
  createStudioAssociato,
  getStudiByAnagrafica,
  updateStudio,
  deleteStudio
} from "../controllers/studiAssociatiController.js";

import { verifyUser, adminOnly } from "../middleware/authMiddlware.js";
import { setOrdineDb } from "../middleware/ordineDbMiddleware.js";

const router = express.Router({ mergeParams: true }); // 🔹 important pour récupérer ordreId et anagraficaId





router.post("/", verifyUser, setOrdineDb,  createStudioAssociato);
router.get("/", verifyUser,  setOrdineDb,   getStudiByAnagrafica);
router.put("/:id", verifyUser, setOrdineDb ,  updateStudio);
router.delete("/:id", verifyUser, adminOnly, setOrdineDb,  deleteStudio);

export default router;
