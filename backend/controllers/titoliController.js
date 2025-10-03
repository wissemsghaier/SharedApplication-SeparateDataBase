// controllers/titoliController.js

export const createTitolo = async (req, res) => {
  try {
    const { anagraficaId } = req.params;
    const { Anagrafica, Titoli } = req.models;

    const anagrafica = await Anagrafica.findByPk(anagraficaId);
    if (!anagrafica) return res.status(404).json({ message: "Anagrafica non trouvée" });

    const allowedFields = [
      "ancodtit", "andattit", "ancuniti", "anuniesp",
      "anpuntit", "anlodtit", "anntit", "anclasse",
      "andicris", "andritcl", "ancaricl",
      "anflita", "anrimti", "anricuti", "antivver"
    ];

    const data = {};
    allowedFields.forEach(f => { if (req.body[f] !== undefined) data[f] = req.body[f]; });
    data.anagrafica_id = anagraficaId;

    const titolo = await Titoli.create(data);
    res.status(201).json({ success: true, data: titolo });
  } catch (error) {
    console.error("CREATE TITOLO ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

export const getTitoliByAnagrafica = async (req, res) => {
  try {
    const { Titoli } = req.models;
    const titoli = await Titoli.findAll({ where: { anagrafica_id: req.params.anagraficaId } });
    res.json({ success: true, count: titoli.length, data: titoli });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateTitolo = async (req, res) => {
  try {
    const { Titoli } = req.models;
    const titolo = await Titoli.findByPk(req.params.id);
    if (!titolo) return res.status(404).json({ message: "Non trouvé" });
    await titolo.update(req.body);
    res.json({ success: true, data: titolo });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteTitolo = async (req, res) => {
  try {
    const { Titoli } = req.models;
    const titolo = await Titoli.findByPk(req.params.id);
    if (!titolo) return res.status(404).json({ message: "Non trouvé" });
    await titolo.destroy();
    res.json({ success: true, message: "Supprimé avec succès" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
