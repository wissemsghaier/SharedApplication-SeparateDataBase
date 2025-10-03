// controllers/alboController.js

export const createAlbo = async (req, res) => {
  try {
    const { anagraficaId } = req.params;
    const { Anagrafica, Albo } = req.models;

    const anagrafica = await Anagrafica.findByPk(anagraficaId);
    if (!anagrafica) return res.status(404).json({ message: "Anagrafica non trouvée" });

    const albo = await Albo.create({ ...req.body, anagrafica_id: anagraficaId });
    res.status(201).json({ success: true, data: albo });

  } catch (error) {
    if (error.name === "SequelizeForeignKeyConstraintError") {
      return res.status(400).json({
        success: false,
        message: `Impossible de créer l'Albo : anagrafica_id invalide.`,
      });
    }
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getAlboByAnagrafica = async (req, res) => {
  try {
    const { Albo } = req.models;
    const albo = await Albo.findAll({ where: { anagrafica_id: req.params.anagraficaId } });
    res.json({ success: true, count: albo.length, data: albo });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateAlbo = async (req, res) => {
  try {
    const { id, anagraficaId } = req.params;
    const { Albo } = req.models;

    const albo = await Albo.findOne({ where: { id, anagrafica_id: anagraficaId } });
    if (!albo) return res.status(404).json({ message: "Albo non trouvé pour cette Anagrafica" });

    const { anagrafica_id, ...safePayload } = req.body;
    await albo.update(safePayload);

    res.json({ success: true, data: albo });
  } catch (error) {
    if (error.name === "SequelizeForeignKeyConstraintError") {
      return res.status(400).json({ success: false, message: `anagrafica_id invalide.` });
    }
    res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteAlbo = async (req, res) => {
  try {
    const { Albo } = req.models;
    const albo = await Albo.findByPk(req.params.id);
    if (!albo) return res.status(404).json({ message: "Albo non trouvé" });

    await albo.destroy();
    res.json({ success: true, message: "Supprimé avec succès" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
