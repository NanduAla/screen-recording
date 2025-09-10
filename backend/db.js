const { Pool } = require('pg');

const pool = new Pool({
  user: "myuser",        // PostgreSQL username
  host: "localhost",
  database: "screenrecorder", // Database name
  password: "Nandu123",  // Password you set
  port: 5432,            // Default PostgreSQL port
});

module.exports = pool;
