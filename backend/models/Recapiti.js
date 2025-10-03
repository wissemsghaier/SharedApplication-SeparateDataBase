import { DataTypes } from "sequelize";

export default (sequelize, Anagrafica) => {
  const Recapiti = sequelize.define(
    "Recapiti",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      anagrafica_id: { type: DataTypes.INTEGER, allowNull: false },
      antipind: DataTypes.STRING,
      anindiri: DataTypes.STRING,
      an_cap: DataTypes.STRING,
      ancodcom: DataTypes.STRING,
      anlocali: DataTypes.STRING,
      anprovin: DataTypes.STRING,
      annazion: DataTypes.STRING,
      antelefo: DataTypes.STRING,
      antelfax: DataTypes.STRING,
      anpubweb: DataTypes.STRING,
    },
    { tableName: "recapiti", timestamps: false }
  );

  if (Anagrafica) {
    Recapiti.belongsTo(Anagrafica, { foreignKey: "anagrafica_id" });
    Anagrafica.hasMany(Recapiti, { foreignKey: "anagrafica_id", as: "recapiti" });
  }

  return Recapiti;
};
