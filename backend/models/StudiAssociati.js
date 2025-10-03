import { DataTypes } from "sequelize";

export default (sequelize, Anagrafica) => {
  const StudiAssociati = sequelize.define(
    "StudiAssociati",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      anagrafica_id: { type: DataTypes.INTEGER, allowNull: false },
      anstuass: DataTypes.STRING,
      ancarstu: DataTypes.STRING,
      andtinsa: DataTypes.DATE,
      andtfisa: DataTypes.DATE,
    },
    { tableName: "studi_associati", timestamps: false }
  );

  if (Anagrafica) {
    StudiAssociati.belongsTo(Anagrafica, { foreignKey: "anagrafica_id" });
    Anagrafica.hasMany(StudiAssociati, { foreignKey: "anagrafica_id", as: "studi_associati" });
  }

  return StudiAssociati;
};
