import { DataTypes } from "sequelize";

export default (sequelize, Anagrafica) => {
  const Albo = sequelize.define(
    "Albo",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      anagrafica_id: { type: DataTypes.INTEGER, allowNull: false },
      antipisc: DataTypes.STRING,
      annunisc: DataTypes.INTEGER,
      andatisc: DataTypes.DATE,
      andatpis: DataTypes.DATE,
      anorprov: DataTypes.STRING,
      anmotcan: DataTypes.STRING,
      andescan: DataTypes.STRING,
      andatcan: DataTypes.DATE,
      andatdec: DataTypes.DATE,
      andtotra: DataTypes.STRING,
      andtisno: DataTypes.DATE,
      anflgisc: DataTypes.STRING,
      andtdeca: DataTypes.DATE,
    },
    { tableName: "albo", timestamps: false }
  );

  if (Anagrafica) {
    Albo.belongsTo(Anagrafica, { foreignKey: "anagrafica_id" });
    Anagrafica.hasMany(Albo, { foreignKey: "anagrafica_id", as: "albi" });
  }

  return Albo;
};
