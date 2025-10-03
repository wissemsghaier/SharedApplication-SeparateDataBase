import { DataTypes } from "sequelize";

export default (sequelize, Anagrafica) => {
  const Contatti = sequelize.define(
    "Contatti",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      anagrafica_id: { type: DataTypes.INTEGER, allowNull: false },
      antipcon: DataTypes.STRING,
      andescon: DataTypes.STRING,
      anpubweb: DataTypes.STRING,
    },
    { tableName: "contatti", timestamps: false }
  );

  if (Anagrafica) {
    Contatti.belongsTo(Anagrafica, { foreignKey: "anagrafica_id" });
    Anagrafica.hasMany(Contatti, { foreignKey: "anagrafica_id", as: "contatti" });
  }

  return Contatti;
};
