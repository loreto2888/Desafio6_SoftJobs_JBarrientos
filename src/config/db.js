const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'softjobs',
  allowExitOnIdle: true,
});

pool.on('connect', () => {
  console.log('Conexion a la base de datos establecida');
});

pool.on('error', (err) => {
  console.error('Error inesperado en la base de datos', err);
});

const query = async (text, params = []) => {
  console.log('SQL ->', text);
  return pool.query(text, params);
};

module.exports = { pool, query };
