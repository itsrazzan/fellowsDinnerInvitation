import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const OUT_DIR = join(ROOT, 'data');
const OUT_FILE = join(OUT_DIR, 'guests.seed.json');

const ENTITIES = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&#x27;': "'",
  '&nbsp;': ' ',
};

function decodeEntities(value) {
  return value
    .replace(/&(amp|lt|gt|quot|#39|#x27|nbsp);/g, (m) => ENTITIES[m] ?? m)
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)));
}

function extract(file) {
  const html = readFileSync(join(ROOT, file), 'utf8');
  const nameMatch = html.match(
    /<p class="greeting__name([^"]*)" id="nama-tamu">([\s\S]*?)<\/p>/i,
  );
  if (!nameMatch) {
    throw new Error(`Tidak menemukan nama tamu di ${file}`);
  }

  const name = decodeEntities(nameMatch[2].replace(/<[^>]+>/g, '').trim());
  const salutationMatch = html.match(/mengundang\s+(.+?)\s+untuk hadir/i);
  const salutation = salutationMatch
    ? decodeEntities(salutationMatch[1].replace(/<[^>]+>/g, '').trim())
    : 'Bapak/Ibu';

  const prefix = file.match(/^(\d+)/);
  const no = prefix ? Number(prefix[1]) : 0;
  const slug = file.replace(/\.html$/i, '').toLowerCase();
  const nameClass = nameMatch[1].trim();

  return {
    id: `g-${slug}`,
    no,
    name,
    slug,
    salutation,
    ...(nameClass ? { nameClass } : {}),
  };
}

const files = readdirSync(ROOT)
  .filter((file) => /^\d+-.*\.html$/i.test(file))
  .sort((a, b) => {
    const na = Number(a.match(/^(\d+)/)?.[1] ?? 0);
    const nb = Number(b.match(/^(\d+)/)?.[1] ?? 0);
    return na - nb || a.localeCompare(b);
  });

const guests = files.map(extract);

const seen = new Set();
for (const guest of guests) {
  if (seen.has(guest.slug)) {
    throw new Error(`Slug duplikat: ${guest.slug}`);
  }
  seen.add(guest.slug);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(
  OUT_FILE,
  `${JSON.stringify({ version: 1, guests }, null, 2)}\n`,
  'utf8',
);

console.log(`Berhasil mengekstrak ${guests.length} tamu ke ${OUT_FILE}`);
console.log('Contoh:', guests[0]);
