const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../../.env') });

module.exports = {
  development: {
    username: process.env.SQL_USERNAME,
    password: process.env.SQL_PASSWORD,
    database: process.env.SQL_DATABASE_NAME,
    host: process.env.SQL_HOST,
    dialect: process.env.SQL_DIALECT || 'postgres',
    pool: {
      max: parseInt(process.env.SQL_MAX_POOL) || 10,
      min: parseInt(process.env.SQL_MIN_POOL) || 0,
      idle: parseInt(process.env.SQL_IDLE) || 10000,
    },
    define: {
      timestamps: false,
      freezeTableName: true,
      underscored: true,
      schema: 'public', // explicitly use public schema
    },
  },
  test: {
    username: process.env.SQL_USERNAME,
    password: process.env.SQL_PASSWORD,
    database: process.env.SQL_DATABASE_NAME,
    host: process.env.SQL_HOST,
    dialect: process.env.SQL_DIALECT || 'postgres',
  },
  production: {
    username: process.env.SQL_USERNAME,
    password: process.env.SQL_PASSWORD,
    database: process.env.SQL_DATABASE_NAME,
    host: process.env.SQL_HOST,
    dialect: process.env.SQL_DIALECT || 'postgres',
  },
};
