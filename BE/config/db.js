const { Sequelize } = require('sequelize');
const path = require('path');
require('dotenv').config();

let sequelize;

const dialect = process.env.DB_DIALECT || 'mysql';

if (dialect === 'mysql') {
  if (process.env.DB_HOST_MASTER && process.env.DB_HOST_REPLICA) {
    sequelize = new Sequelize(
      process.env.DB_NAME || 'db_rabit',
      null,
      null,
      {
        dialect: 'mysql',
        logging: false,
        replication: {
          write: {
            host: process.env.DB_HOST_MASTER,
            username: process.env.DB_USER || 'root',
            password: process.env.DB_PASS || '',
            port: process.env.DB_PORT || '3306'
          },
          read: [
            {
              host: process.env.DB_HOST_REPLICA,
              username: process.env.DB_USER || 'root',
              password: process.env.DB_PASS || '',
              port: process.env.DB_PORT || '3306'
            }
          ]
        }
      }
    );
  } else {
    sequelize = new Sequelize(
      process.env.DB_NAME || 'db_rabit',
      process.env.DB_USER || 'root',
      process.env.DB_PASS || '',
      {
        host: process.env.DB_HOST || '127.0.0.1',
        port: process.env.DB_PORT || '3306',
        dialect: 'mysql',
        logging: false,
      }
    );
  }
} else {
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '..', 'database.sqlite'),
    logging: false,
  });
}

module.exports = sequelize;
