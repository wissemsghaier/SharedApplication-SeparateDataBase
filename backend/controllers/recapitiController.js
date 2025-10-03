// controllers/recapitiController.js

export const createRecapito = async (req, res) => {
  try {
    const { anagraficaId } = req.params;
    const { Anagrafica, Recapiti } = req.models;

    const anagrafica = await Anagrafica.findByPk(anagraficaId);
    if (!anagrafica) return res.status(404).json({ message: "Anagrafica non trouvée" });

    const recapito = await Recapiti.create({ ...req.body, anagrafica_id: anagraficaId });
    res.status(201).json({ success: true, data: recapito });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getRecapitiByAnagrafica = async (req, res) => {
  try {
    const { Recapiti } = req.models;
    const recapiti = await Recapiti.findAll({ where: { anagrafica_id: req.params.anagraficaId } });
    res.json({ success: true, count: recapiti.length, data: recapiti });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateRecapito = async (req, res) => {
  try {
    const { Recapiti } = req.models;
    const recapito = await Recapiti.findByPk(req.params.id);
    if (!recapito) return res.status(404).json({ message: "Non trouvé" });

    await recapito.update(req.body);
    res.json({ success: true, data: recapito });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteRecapito = async (req, res) => {
  try {
    const { Recapiti } = req.models;
    const recapito = await Recapiti.findByPk(req.params.id);
    if (!recapito) return res.status(404).json({ message: "Non trouvé" });

    await recapito.destroy();
    res.json({ success: true, message: "Supprimé avec succès" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
