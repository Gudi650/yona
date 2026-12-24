-- Tables for the YONA admin content. One row in contact.

CREATE TABLE IF NOT EXISTS admins (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS contact (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  instagram TEXT NOT NULL,
  office TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS programs (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  number TEXT NOT NULL,
  title TEXT NOT NULL,
  lines TEXT[] NOT NULL,
  text TEXT NOT NULL,
  supports TEXT[] NOT NULL,
  who TEXT NOT NULL,
  how TEXT NOT NULL,
  photo TEXT,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS stories (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  date TEXT NOT NULL,
  place TEXT,
  text TEXT NOT NULL,
  body TEXT NOT NULL,
  photo TEXT,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS team (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  photo TEXT,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS numbers (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  number TEXT NOT NULL,
  label TEXT NOT NULL,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS reports (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  year TEXT NOT NULL,
  file TEXT,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS gallery (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  label TEXT NOT NULL,
  photo TEXT,
  sort_order INTEGER NOT NULL
);
