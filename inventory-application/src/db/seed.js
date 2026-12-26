import { Client } from 'pg';

const SQL = `
CREATE TABLE IF NOT EXISTS developers (
  id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  UNIQUE(name)
);

CREATE TABLE IF NOT EXISTS games (
  id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS genres (
  id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  UNIQUE(name)
);

CREATE TABLE IF NOT EXISTS game_developers (
  id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  developer_id INT NOT NULL REFERENCES developers(id) ON DELETE CASCADE,
  game_id INT NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  UNIQUE(developer_id, game_id)
);

CREATE TABLE IF NOT EXISTS game_genres (
  id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  game_id INT NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  genre_id INT NOT NULL REFERENCES genres(id) ON DELETE CASCADE,
  UNIQUE(game_id, genre_id)
);

INSERT INTO developers (name) 
  VALUES 
    ('Riot Games'),
    ('Valve'),
    ('My Company Name');

INSERT INTO games (name) 
  VALUES 
    ('League of Legends'),
    ('Left 4 Dead'),
    ('My Game Name');

INSERT INTO genres (name) 
  VALUES 
    ('Action'),
    ('Role Playing'),
    ('Zombie'),
    ('Thriller'),
    ('My Custom Genre');

INSERT INTO game_developers (developer_id, game_id) 
  VALUES 
    (1, 1),
    (2, 2),
    (3, 3);

INSERT INTO game_genres (game_id, genre_id) 
  VALUES 
    (1, 1),
    (1, 2),
    (2, 3),
    (2, 4),
    (3, 5);
`;

async function main() {
  console.log('seeding...');

  const { HOST, USER, PASSWORD, DATABASE, PORT } = process.env;

  const client = new Client({
    host: HOST,
    user: USER,
    password: PASSWORD,
    database: DATABASE,
    port: PORT,
  });

  await client.connect();
  await client.query(SQL);
  await client.end();

  console.log('done');
}

main();
