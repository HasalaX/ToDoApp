import { Pool } from 'pg';

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,   // "db" inside Docker, set via docker-compose.yml
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
});

export default pool;