import * as fs from 'fs';
import * as path from 'path';

/** Loaded from `test-data/credentials.json` — no secrets in code. */
export type Credentials = {
  email: string;
  password: string;
};

type RawCredentials = {
  email?: string;
  /** Legacy key; use `email` in JSON for the Email field. */
  username?: string;
  password: string;
};

export type AppTestData = {
  homelite: {
    entryPath: string;
    urlAfterLoginContains: string;
  };
};

function readDataFile<T>(filename: string, missingHint: string): T {
  const full = path.join(process.cwd(), 'test-data', filename);
  if (!fs.existsSync(full)) {
    throw new Error(`Missing ${full}. ${missingHint}`);
  }
  const raw = fs.readFileSync(full, 'utf-8');
  return JSON.parse(raw) as T;
}

function parseCredentialsFile(): RawCredentials {
  return readDataFile<RawCredentials>(
    'credentials.json',
    'Copy test-data/credentials.example.json to test-data/credentials.json and set email and password.',
  );
}

export function loadAppTestData(): AppTestData {
  return readDataFile<AppTestData>(
    'app.json',
    'Add test-data/app.json to the project (see repo template).',
  );
}

export function loadCredentials(): Credentials {
  const raw = parseCredentialsFile();
  const email = raw.email?.trim() || raw.username?.trim();
  if (!email) {
    throw new Error('credentials.json must set "email" (or legacy "username") and "password".');
  }
  if (!raw.password) {
    throw new Error('credentials.json must set "password".');
  }
  return { email, password: raw.password };
}
