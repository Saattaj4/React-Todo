BEGIN;

DROP TABLE IF EXISTS task;
DROP TABLE IF EXISTS account;

CREATE TABLE account (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL
);

CREATE TABLE task (
  id SERIAL PRIMARY KEY,
  description TEXT NOT NULL
);

-- seed one task so tests expecting non-empty array pass
INSERT INTO task (description) VALUES ('Initial test task');

COMMIT;
