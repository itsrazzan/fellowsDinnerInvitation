#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { BlobNotFoundError, head, put } from '@vercel/blob';

const BLOB_PATH = 'data/guests.json';
const seedPath = path.join(process.cwd(), 'data', 'guests.seed.json');
const force = process.argv.includes('--force');

if (
  !process.env.BLOB_READ_WRITE_TOKEN &&
  !(process.env.BLOB_STORE_ID && process.env.VERCEL_OIDC_TOKEN)
) {
  console.error('BLOB_READ_WRITE_TOKEN belum diset. Jalankan "vercel env pull .env.local" dulu.');
  process.exit(1);
}

const seed = JSON.parse(await readFile(seedPath, 'utf8'));

try {
  await head(BLOB_PATH);
  if (!force) {
    console.error(`Blob ${BLOB_PATH} sudah ada. Jalankan dengan "--force" untuk menimpa.`);
    process.exit(1);
  }
} catch (error) {
  if (!(error instanceof BlobNotFoundError)) {
    console.error(error);
    process.exit(1);
  }
}

await put(BLOB_PATH, JSON.stringify(seed, null, 2), {
  access: 'private',
  allowOverwrite: true,
  contentType: 'application/json',
});

console.log(`Seed ${seed.guests.length} tamu ke ${BLOB_PATH}.`);
