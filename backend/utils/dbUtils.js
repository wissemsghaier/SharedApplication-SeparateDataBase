import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

// Connexion "root" vers une DB neutre (postgres ou DB centrale)
const sequelizeRoot = new Sequelize(
  process.env.POSTGRES_DB, // une DB neutre
  process.env.POSTGRES_USER,
  process.env.POSTGRES_PASSWORD,
  {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT || 5432,
    dialect: "postgres",
    logging: false,
  }
);

// 🔹 Créer une DB spécifique à un Ordine
export const createOrdineDatabase = async (numero) => {
  const dbName = `db_ordine_${numero}`;
  await sequelizeRoot.query(`CREATE DATABASE "${dbName}"`);
  console.log(`✅ Database ${dbName} créée`);
  return new Sequelize(dbName, process.env.POSTGRES_USER, process.env.POSTGRES_PASSWORD, {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT || 5432,
    dialect: "postgres",
    logging: false,
  });
};

// 🔹 Supprimer une DB spécifique à un Ordine
export const dropOrdineDatabase = async (numero) => {
  const dbName = `db_ordine_${numero}`;

  // Terminer toutes les connexions actives sur cette DB
  await sequelizeRoot.query(`
    SELECT pg_terminate_backend(pid) 
    FROM pg_stat_activity 
    WHERE datname='${dbName}' AND pid <> pg_backend_pid();
  `);

  await sequelizeRoot.query(`DROP DATABASE IF EXISTS "${dbName}"`);
  console.log(`✅ Database ${dbName} supprimée`);
};

// 🔹 Renommer une DB si le numero change
export const renameOrdineDatabase = async (oldNumero, newNumero) => {
  const oldDb = `db_ordine_${oldNumero}`;
  const newDb = `db_ordine_${newNumero}`;

  // Terminer toutes les connexions sur l'ancienne DB
  await sequelizeRoot.query(`
    SELECT pg_terminate_backend(pid)
    FROM pg_stat_activity
    WHERE datname='${oldDb}' AND pid <> pg_backend_pid();
  `);

  // Renommer la DB depuis une autre DB neutre
  await sequelizeRoot.query(`ALTER DATABASE "${oldDb}" RENAME TO "${newDb}"`);
  console.log(`✅ Database renommée de ${oldDb} → ${newDb}`);
};
