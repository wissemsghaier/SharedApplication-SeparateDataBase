// 🔹 Tables à auditer
const tablesToAudit = [
  "anagrafica",
  "abilitazioni",
  "albo",
  "attivita_professionale",
  "contatti",
  "recapiti",
  "settori",
  "studi_associati",
  "titoli"
];

// 🔹 Fonction utilitaire pour formater les changements (sans id ni anagrafica_id)
const formatLogChanges = (log) => {
  const oldData = log.old_data || {};
  const newData = log.new_data || {};

  // 🔹 Récupérer uniquement les champs qui ont changé (exclut id/anagrafica_id)
  const changedFields = Object.keys({ ...oldData, ...newData })
    .filter(key => oldData[key] !== newData[key] && key !== "id" && key !== "anagrafica_id");

  const changes = changedFields.map(key => ({
    field: key,
    before: oldData[key] ?? null,
    after: newData[key] ?? null
  }));

  return {
    id: log.id,
    log_time: log.log_time,
    user: log.username || "system",
    table: log.table_name,
    action: log.action_type,
    changes
  };
};

// 🔹 Récupérer les 100 derniers logs
export const getAuditLogs = async (req, res) => {
  try {
    const sequelize = req.ordineDb;

    const logs = await sequelize.query(
      `SELECT * FROM audit_logs
       WHERE table_name = ANY(ARRAY[:tables]::text[])
       ORDER BY log_time DESC
       LIMIT 100`,
      {
        replacements: { tables: tablesToAudit },
        type: sequelize.QueryTypes.SELECT
      }
    );

    const formattedLogs = logs.map(formatLogChanges);
    res.status(200).json({ success: true, total: formattedLogs.length, data: formattedLogs });
  } catch (err) {
    console.error("❌ getAuditLogs error:", err);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

// 🔹 Récupérer les logs d’une anagrafica spécifique
export const getLogsByAnagraficaId = async (req, res) => {
  try {
    const sequelize = req.ordineDb;
    const { anagraficaId } = req.params;

    const logs = await sequelize.query(
      `SELECT * FROM audit_logs
       WHERE table_name = ANY(ARRAY[:tables]::text[])
       AND (
         old_data @> :idJson OR
         new_data @> :idJson OR
         old_data @> :anagraficaIdJson OR
         new_data @> :anagraficaIdJson
       )
       ORDER BY log_time DESC`,
      {
        replacements: {
          tables: tablesToAudit,
          idJson: JSON.stringify({ id: Number(anagraficaId) }),
          anagraficaIdJson: JSON.stringify({ anagrafica_id: Number(anagraficaId) })
        },
        type: sequelize.QueryTypes.SELECT
      }
    );

    const formattedLogs = logs.map(formatLogChanges);
    res.status(200).json({ success: true, total: formattedLogs.length, data: formattedLogs });
  } catch (err) {
    console.error("❌ getLogsByAnagraficaId error:", err);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};
