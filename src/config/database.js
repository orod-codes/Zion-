require('dotenv').config();

module.exports = {
  development: {
    // Use SQLite for easier setup, or PostgreSQL if configured
    dialect: process.env.DB_DIALECT || 'sqlite',
    storage: process.env.DB_DIALECT === 'sqlite' ? './database.sqlite' : undefined,
    username: process.env.DB_USER || (process.env.DB_DIALECT === 'sqlite' ? undefined : 'postgres'),
    password: process.env.DB_PASSWORD || (process.env.DB_DIALECT === 'sqlite' ? undefined : 'password'),
    database: process.env.DB_NAME || (process.env.DB_DIALECT === 'sqlite' ? 'fms_database' : 'fms_database'),
    host: process.env.DB_HOST || (process.env.DB_DIALECT === 'sqlite' ? undefined : 'localhost'),
    port: process.env.DB_PORT || (process.env.DB_DIALECT === 'sqlite' ? undefined : 5432),
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: process.env.DB_DIALECT === 'sqlite' ? undefined : {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  },
  test: {
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
    database: (process.env.DB_NAME || 'fms_database') + '_test',
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    logging: false
  },
  production: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    logging: false,
    pool: {
      max: 20,
      min: 5,
      acquire: 30000,
      idle: 10000
    },
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    }
  }
};
