// controllers/anagraficaController.js

/**
 * 🔹 Créer une nouvelle Anagrafica et ses sous-tables
 * POST /api/ordini/:ordineId/anagrafica
 */
export const createAnagrafica = async (req, res) => {
  try {
    const { ordineId } = req.params;
    const { Anagrafica, Recapiti, Contatti, AttivitaProfessionale, StudiAssociati, Albo } = req.models;

    if (!ordineId) return res.status(400).json({ error: "ordineId manquant" });

    // Nettoyer les champs vides
    const cleanData = { ...req.body };
    Object.keys(cleanData).forEach((key) => {
      if (cleanData[key] === "") cleanData[key] = null;
    });

    // Créer l'anagrafica
    const anagrafica = await Anagrafica.create({
      ...cleanData,
      ordine_id: ordineId, // correspond à la colonne dans la DB
    });

    // Créer les sous-tables si présentes
    if (cleanData.recapiti && Array.isArray(cleanData.recapiti)) {
      await Promise.all(
        cleanData.recapiti.map(r => Recapiti.create({ ...r, anagrafica_id: anagrafica.id }))
      );
    }

    if (cleanData.contatti && Array.isArray(cleanData.contatti)) {
      await Promise.all(
        cleanData.contatti.map(c => Contatti.create({ ...c, anagrafica_id: anagrafica.id }))
      );
    }

    if (cleanData.attivita_professionale && Array.isArray(cleanData.attivita_professionale)) {
      await Promise.all(
        cleanData.attivita_professionale.map(a => AttivitaProfessionale.create({ ...a, anagrafica_id: anagrafica.id }))
      );
    }

    // Autres sous-tables similaires (StudiAssociati, Albo...) si besoin

    res.status(201).json({ success: true, data: anagrafica });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error.message });
  }
};

/**
 * 🔹 Mettre à jour une Anagrafica
 */
export const updateAnagrafica = async (req, res) => {
  try {
    const { id } = req.params;
    const { Anagrafica } = req.models;

    const anagrafica = await Anagrafica.findByPk(id);
    if (!anagrafica) return res.status(404).json({ message: "Anagrafica non trouvée" });

    const cleanData = { ...req.body };
    Object.keys(cleanData).forEach(k => { if (cleanData[k] === "") cleanData[k] = null; });

    await anagrafica.update(cleanData);
    res.json({ success: true, data: anagrafica });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error.message });
  }
};

/**
 * 🔹 Récupérer toutes les Anagrafiche d'un Ordine
 */
export const getAnagraficaByOrdine = async (req, res) => {
  try {
    const { ordineId } = req.params;
    const { Anagrafica } = req.models;

    const anagrafiche = await Anagrafica.findAll({ where: { ordine_id: ordineId } });
    res.json({ success: true, data: anagrafiche });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error.message });
  }
};

/**
 * 🔹 Récupérer une Anagrafica par ID
 */
export const getAnagraficaById = async (req, res) => {
  try {
    const { id } = req.params;
    const { Anagrafica } = req.models;

    const anagrafica = await Anagrafica.findByPk(id);
    if (!anagrafica) return res.status(404).json({ message: "Anagrafica non trouvée" });

    res.json({ success: true, data: anagrafica });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error.message });
  }
};

/**
 * 🔹 Supprimer une Anagrafica
 */
export const deleteAnagrafica = async (req, res) => {
  try {
    const { id } = req.params;
    const { Anagrafica } = req.models;

    const anagrafica = await Anagrafica.findByPk(id);
    if (!anagrafica) return res.status(404).json({ message: "Anagrafica non trouvée" });

    await anagrafica.destroy();
    res.json({ success: true, message: "Supprimée avec succès" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error.message });
  }
};

/**
 * 🔹 Récupérer une Anagrafica avec toutes ses sous-tables
 */
export const getAnagraficaWithSubTables = async (req, res) => {
  try {
    const { id } = req.params;
    const { Anagrafica, Recapiti, Contatti, AttivitaProfessionale, StudiAssociati, Albo, Settori, Abilitazioni, Titoli } = req.models;

    const anagrafica = await Anagrafica.findByPk(id, {
      include: [
        { model: Recapiti, as: "recapiti" },
        { model: Contatti, as: "contatti" },
        { model: AttivitaProfessionale, as: "attivita_professionale" },
        { model: StudiAssociati, as: "studi_associati" },
        {
          model: Albo,
          as: "albi",
          include: [{ model: Settori, as: "settori" }]
        },
        { model: Abilitazioni, as: "abilitazioni" },
        { model: Titoli, as: "titoli" }
      ]
    });

    if (!anagrafica) return res.status(404).json({ success: false, message: "Anagrafica non trouvée" });

    res.json({ success: true, data: anagrafica });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};
