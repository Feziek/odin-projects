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
  // const { HOST, USER, PASSWORD, DATABASE, DBPORT } = process.env;

  const connectionString = process.env.DATABASE_PUBLIC_URL;
  const { hostname, port } = new URL(connectionString);
  console.log(`Seeding to ${hostname}:${port}`);

  const client = new Client({
    // for local db
    // connectionString: `postgresql://${USER}:${PASSWORD}@${HOST}:${DBPORT}/${DATABASE}`,
    connectionString,
  });

  await client.connect();
  await client.query(SQL);
  await client.end();

  console.log('done');
}

main();
