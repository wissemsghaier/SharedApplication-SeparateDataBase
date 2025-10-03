import { DataTypes } from "sequelize";

export default (sequelize, Anagrafica) => {
  const Titoli = sequelize.define(
    "Titoli",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      anagrafica_id: { type: DataTypes.INTEGER, allowNull: false },
      ancodtit: DataTypes.STRING,
      andattit: DataTypes.DATE,
      ancuniti: DataTypes.STRING,
      anuniesp: DataTypes.STRING,
      anpuntit: DataTypes.STRING,
      anlodtit: DataTypes.STRING,
      anntit: DataTypes.INTEGER,
      anclasse: DataTypes.INTEGER,
      andicris: DataTypes.STRING,
      andritcl: DataTypes.DATE,
      ancaricl: DataTypes.STRING,
      anflita: DataTypes.BOOLEAN,
      anrimti: DataTypes.BOOLEAN,
      anricuti: DataTypes.BOOLEAN,
      antivver: DataTypes.BOOLEAN,
    },
    { tableName: "titoli", timestamps: false }
  );

  if (Anagrafica) {
    Titoli.belongsTo(Anagrafica, { foreignKey: "anagrafica_id" });
    Anagrafica.hasMany(Titoli, { foreignKey: "anagrafica_id", as: "titoli" });
  }

  return Titoli;
};
