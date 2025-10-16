import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const dbType = process.env.DB_TYPE || 'mysql';
const dbHost = process.env.DB_HOST || 'localhost';
const dbUser = process.env.DB_USER || 'root';
const dbPassword = process.env.DB_PASSWORD || '';
const dbName = process.env.DB_NAME || 'fic_analytics';
const dbPort = parseInt(process.env.DB_PORT || '3306');

let sequelize: Sequelize;

switch (dbType.toLowerCase()) {
  case 'mysql':
    sequelize = new Sequelize(dbName, dbUser, dbPassword, {
      host: dbHost,
      port: dbPort,
      dialect: 'mysql',
      logging: false,
    });
    break;
  case 'postgres':
  case 'postgresql':
    sequelize = new Sequelize(dbName, dbUser, dbPassword, {
      host: dbHost,
      port: dbPort,
      dialect: 'postgres',
      logging: false,
    });
    break;
  default:
    throw new Error(`Unsupported database type: ${dbType}`);
}

export default sequelize;