import { Pool } from 'pg';

const { HOST, USER, PASSWORD, DATABASE, DBPORT } = process.env;

export default new Pool({
  host: HOST,
  user: USER,
  password: PASSWORD,
  database: DATABASE,
  port: DBPORT,
});
