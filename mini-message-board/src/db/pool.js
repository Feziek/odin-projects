import { Pool } from 'pg';

// const { HOST, USER, PASSWORD, DATABASE, DBPORT } = process.env;

export default new Pool({
  // local db config
  // host: HOST,
  // user: USER,
  // password: PASSWORD,
  // database: DATABASE,
  // port: DBPORT,
  connectionString: process.env.DATABASE_URL,
});
