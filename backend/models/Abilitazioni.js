import { DataTypes } from "sequelize";

export default (sequelize, Anagrafica) => {
  const Abilitazioni = sequelize.define(
    "Abilitazioni",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      anagrafica_id: { type: DataTypes.INTEGER, allowNull: false },
      anambabi: DataTypes.STRING,
      andatabi: DataTypes.DATE,
      ancunabi: DataTypes.STRING,
      anlocabi: DataTypes.STRING,
      anpunabi: DataTypes.STRING,
      anlodebi: DataTypes.STRING,
      anabilve: DataTypes.STRING,
      andatarv: DataTypes.DATE,
    },
    { tableName: "abilitazioni", timestamps: false }
  );

  if (Anagrafica) {
    Abilitazioni.belongsTo(Anagrafica, { foreignKey: "anagrafica_id" });
    Anagrafica.hasMany(Abilitazioni, { foreignKey: "anagrafica_id", as: "abilitazioni" });
  }

  return Abilitazioni;
};
