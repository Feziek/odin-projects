import pool from './pool.js';

export async function getAllMessages() {
  const { rows } = await pool.query('SELECT * FROM messages');
  return rows;
}

export async function getMessageById(id) {
  const { rows } = await pool.query('SELECT * FROM messages WHERE id = $1', [
    id,
  ]);
  return rows;
}

export async function insertNewMessage(username, message) {
  const query = `
  INSERT INTO messages (username, message)
  VALUES
    ($1, $2)
  `;
  await pool.query(query, [username, message]);
}
