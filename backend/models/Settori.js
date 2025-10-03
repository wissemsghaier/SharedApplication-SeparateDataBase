import { DataTypes } from "sequelize";

export default (sequelize, Albo) => {
  const Settori = sequelize.define(
    "Settori",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      albo_id: { type: DataTypes.INTEGER, allowNull: false },
      ansezion: DataTypes.STRING,
      ansotsez: DataTypes.STRING,
      ansezspe: DataTypes.STRING,
      ansettore: DataTypes.STRING,
    },
    { tableName: "settori", timestamps: false }
  );

  if (Albo) {
    Settori.belongsTo(Albo, { foreignKey: "albo_id" });
    Albo.hasMany(Settori, { foreignKey: "albo_id", as: "settori" });
  }

  return Settori;
};
