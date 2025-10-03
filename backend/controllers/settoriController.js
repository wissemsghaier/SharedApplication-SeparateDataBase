export const createSettore = async (req, res) => {
  try {
    const { alboId } = req.params;
    const { Albo, Settori } = req.models;

    const albo = await Albo.findByPk(alboId);
    if (!albo) return res.status(404).json({ message: "Albo non trouvé" });

    const settore = await Settori.create({ ...req.body, albo_id: alboId });
    res.status(201).json({ success: true, data: settore });
  } catch (error) {
    console.error("CREATE SETTORE ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

export const getSettoriByAlbo = async (req, res) => {
  try {
    const { Settori } = req.models;
    const settori = await Settori.findAll({ where: { albo_id: req.params.alboId } });
    res.json({ success: true, count: settori.length, data: settori });
  } catch (error) {
    console.error("GET SETTORI ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

export const updateSettore = async (req, res) => {
  try {
    const { Settori } = req.models;
    const settore = await Settori.findByPk(req.params.id);
    if (!settore) return res.status(404).json({ message: "Settore non trouvé" });

    await settore.update(req.body);
    res.json({ success: true, data: settore });
  } catch (error) {
    console.error("UPDATE SETTORE ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

export const deleteSettore = async (req, res) => {
  try {
    const { Settori } = req.models;
    const settore = await Settori.findByPk(req.params.id);
    if (!settore) return res.status(404).json({ message: "Settore non trouvé" });

    await settore.destroy();
    res.json({ success: true, message: "Settore supprimé avec succès" });
  } catch (error) {
    console.error("DELETE SETTORE ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};
