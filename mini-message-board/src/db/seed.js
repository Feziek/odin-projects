import { Client } from 'pg';

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  username VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO messages (username, message)
  VALUES
    ('Amando', 'Hi there!'),
    ('Charles', 'Hello World!'),
    ('Zef', 'Thanks for visiting!');
`;

async function main() {
  console.log('...seeding');  
  const { HOST, USER, PASSWORD, DATABASE, DBPORT } = process.env;
  const client = new Client({
    connectionString: `postgresql://${USER}:${PASSWORD}@${HOST}:${DBPORT}/${DATABASE}`,
  });

  await client.connect();
  await client.query(SQL);
  await client.end();

  console.log('done');
}

main();
