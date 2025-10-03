// middlewares/setOrdineDb.js
import Ordine from "../models/Ordine.js";
import { getOrdineDbConnection } from "../db/db.js";

export const setOrdineDb = async (req, res, next) => {
  try {
    const ordineId = req.params.ordineId || req.body.ordineId;
    if (!ordineId) return res.status(400).json({ message: "Ordine ID required" });

    const ordine = await Ordine.findByPk(ordineId);
    if (!ordine) return res.status(404).json({ message: "Ordine not found" });

    const ordineNumero = ordine.numero;
    const sequelize = getOrdineDbConnection(ordineNumero);

    // 🔹 Import dynamique des modèles
    const Anagrafica = (await import("../models/Anagrafica.js")).default(sequelize, null);
    const Abilitazioni = (await import("../models/Abilitazioni.js")).default(sequelize, Anagrafica);
    const Albo = (await import("../models/Albo.js")).default(sequelize, Anagrafica);
    const AttivitaProfessionale = (await import("../models/AttivitaProfessionale.js")).default(sequelize, Anagrafica);
    const Settori = (await import("../models/Settori.js")).default(sequelize, Albo);
    const Contatti = (await import("../models/Contatti.js")).default(sequelize, Anagrafica);
    const Recapiti = (await import("../models/Recapiti.js")).default(sequelize, Anagrafica);
    const StudiAssociati = (await import("../models/StudiAssociati.js")).default(sequelize, Anagrafica);
    const Titoli = (await import("../models/Titoli.js")).default(sequelize, Anagrafica);

    // 🔹 Attacher les modèles à req.models
    req.ordineDb = sequelize;
    req.models = { Anagrafica, Abilitazioni, Albo, Settori , AttivitaProfessionale, Contatti, Recapiti, StudiAssociati ,Titoli};
    req.ordine = ordine;


     // 🔹 Définir l’utilisateur courant PostgreSQL avant tout audit
    await sequelize.query(
      `SET session "app.current_user" = :email`,
      { replacements: { email: req.user?.email || 'system' } }
    );

    // 🔹 Synchroniser les tables si elles n’existent pas
    await Anagrafica.sync();
    await Abilitazioni.sync();
    await Albo.sync();
    await Settori.sync();
    await AttivitaProfessionale.sync();
    await Contatti.sync();
    await Recapiti.sync();
    await StudiAssociati.sync();
    await Titoli.sync();

    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
