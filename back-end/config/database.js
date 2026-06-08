const mysql = require('mysql2');
require('dotenv').config();

// Single connection (not pool)
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

connection.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err.message);
    setTimeout(() => {
      connection.connect();
    }, 3000);
  } else {
    console.log('MySQL Connected successfully');
  }
});

// Reconnection logic
connection.on('error', (err) => {
  console.error('Database error:', err);
  if (err.code === 'PROTOCOL_CONNECTION_LOST') {
    connection.connect();
  }
  if (err.code === 'ER_CON_COUNT_ERROR') {
    connection.connect();
  }
  if (err.code === 'ER_ACCESS_DENIED_ERROR') {
    console.error('Database access denied');
  }
});

module.exports = connection;
