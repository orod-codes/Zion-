const { Sequelize } = require('sequelize');
const config = require('./database'); // Import the configuration object

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

// Create Sequelize instance with proper configuration
const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    logging: dbConfig.logging,
    pool: dbConfig.pool,
    dialectOptions: dbConfig.dialectOptions,
    storage: dbConfig.storage,
    // Additional SQLite configuration
    define: {
      timestamps: true,
      underscored: false,
      freezeTableName: true
    }
  }
);

module.exports = { sequelize, config: dbConfig };
