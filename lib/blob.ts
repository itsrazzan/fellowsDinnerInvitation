import { BlobNotFoundError, BlobPreconditionFailedError, get, head, put } from '@vercel/blob';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import seed from '@/data/guests.seed.json';
import type { GuestData } from '@/lib/guests';

const BLOB_PATH = 'data/guests.json';
const LOCAL_PATH = path.join(process.cwd(), 'data', 'guests.local.json');

export type GuestDataSnapshot = {
  data: GuestData;
  etag?: string;
};

export function isBlobConfigured(): boolean {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN ||
      (process.env.VERCEL_OIDC_TOKEN && process.env.BLOB_STORE_ID),
  );
}

function seedData(): GuestData {
  return structuredClone(seed) as GuestData;
}

/**
 * ETag untuk `ifMatch` diambil dari head(), bukan dari get().
 * get() membaca header HTTP dari domain delivery blob (bisa weak ETag / `W/"..."`),
 * sedangkan `ifMatch` dibandingkan dengan ETag metadata di control API. Dua nilai itu
 * tidak selalu sama, sehingga penulisan selalu ditolak dengan 412 "ETag mismatch".
 */
async function readBlobEtag(): Promise<string | undefined> {
  try {
    const metadata = await head(BLOB_PATH);
    return metadata.etag || undefined;
  } catch (error) {
    if (error instanceof BlobNotFoundError) return undefined;
    // Jangan gagalkan pembacaan hanya karena metadata tidak tersedia;
    // tanpa ETag penulisan berjalan tanpa precondition.
    console.warn('[blob] gagal membaca ETag lewat head():', error);
    return undefined;
  }
}

export async function readGuestData(
  { withEtag = false }: { withEtag?: boolean } = {},
): Promise<GuestDataSnapshot> {
  if (isBlobConfigured()) {
    const [result, etag] = await Promise.all([
      get(BLOB_PATH, { access: 'private', useCache: false }),
      // Hanya penulisan yang butuh ETag; halaman undangan cukup membaca isinya.
      withEtag ? readBlobEtag() : Promise.resolve(undefined),
    ]);

    if (!result || result.statusCode !== 200 || !result.stream) {
      return { data: seedData() };
    }

    const text = await new Response(result.stream).text();
    return {
      data: JSON.parse(text) as GuestData,
      etag,
    };
  }

  try {
    const text = await fs.readFile(LOCAL_PATH, 'utf8');
    return { data: JSON.parse(text) as GuestData };
  } catch {
    return { data: seedData() };
  }
}

export async function writeGuestData(data: GuestData, etag?: string): Promise<GuestData> {
  const payload: GuestData = {
    ...data,
    version: 1,
    updatedAt: new Date().toISOString(),
  };

  if (isBlobConfigured()) {
    await put(BLOB_PATH, JSON.stringify(payload), {
      access: 'private',
      allowOverwrite: true,
      contentType: 'application/json',
      ifMatch: etag,
    });
    return payload;
  }

  if (process.env.VERCEL) {
    throw new Error(
      'Vercel Blob belum terhubung ke project ini. Hubungkan Blob store lalu redeploy.',
    );
  }

  await fs.mkdir(path.dirname(LOCAL_PATH), { recursive: true });
  await fs.writeFile(LOCAL_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  return payload;
}

export async function mutateGuestData<T>(mutator: (data: GuestData) => T): Promise<T> {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const snapshot = await readGuestData({ withEtag: true });
    const result = mutator(snapshot.data);

    try {
      await writeGuestData(snapshot.data, snapshot.etag);
      return result;
    } catch (error) {
      if (!(error instanceof BlobPreconditionFailedError)) throw error;
      if (attempt < 2) continue;
      // ETag dari head() tetap ditolak setelah 3 percobaan. Jangan biarkan admin
      // terkunci: lanjut ke penulisan tanpa precondition di bawah.
      console.warn('[blob] ifMatch ditolak 3x, menulis tanpa precondition');
    }
  }

  const snapshot = await readGuestData();
  const result = mutator(snapshot.data);
  await writeGuestData(snapshot.data);
  return result;
}
