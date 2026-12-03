# Gala Dinner Fellowship 2026 — Undangan

Undangan digital Gala Dinner Fellowship 2026. Dulu berupa kumpulan file HTML statis,
sekarang dijalankan sebagai aplikasi Next.js dengan data tamu di Vercel Blob dan
dashboard admin untuk menambah tamu.

## Stack

- Next.js 16 (App Router) + TypeScript
- React 19
- Vercel Blob (penyimpanan data tamu)
- `jose` untuk cookie sesi admin

## Menjalankan di lokal

```bash
npm install
cp .env.example .env.local   # lalu isi nilainya
npm run dev
```

Buka http://localhost:3000.

Jika `BLOB_READ_WRITE_TOKEN` kosong, aplikasi memakai data seed di
`data/guests.seed.json` dan menyimpan perubahan ke `data/guests.local.json`
(file ini di-gitignore, hanya untuk development).

## Environment variables

| Variabel | Wajib | Keterangan |
| --- | --- | --- |
| `ADMIN_PASSWORD` | Ya | Password untuk masuk ke `/admin` |
| `AUTH_SECRET` | Ya | String acak untuk menandatangani cookie sesi (min. 32 karakter) |
| `BLOB_READ_WRITE_TOKEN` | Ya di produksi | Token Vercel Blob; terisi otomatis jika project terhubung ke Blob store |
| `NEXT_PUBLIC_SITE_URL` | Tidak | Domain publik untuk tampilan daftar link |

Membuat `AUTH_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Data tamu

- `data/guests.seed.json` — data awal 90 tamu, hasil ekstraksi dari HTML lama.
- `data/guests.json` — lokasi data di Vercel Blob (private).
- `npm run extract` — mengekstrak ulang seed dari file HTML lama (butuh file lama).
- `npm run seed` — mengunggah seed ke Vercel Blob. Tambahkan `-- --force` untuk menimpa.

Untuk lokal, ambil environment dari Vercel:

```bash
vercel env pull .env.local
npm run seed -- --force
```

## Halaman

| URL | Keterangan |
| --- | --- |
| `/` | Undangan generik (tanpa nama tamu) |
| `/<slug>` | Undangan personal, mis. `/01-nurkhasa-siregar` |
| `/<slug>.html` | URL lama tetap jalan, mis. `/01-nurkhasa-siregar.html` |
| `/daftar-link` | Daftar semua link undangan |
| `/admin` | Dashboard admin (perlu login) |
| `/admin/login` | Halaman login admin |

`/index.html` dan `/daftar-link-undangan.html` dialihkan permanen ke URL baru.

## Dashboard admin

1. Buka `/admin`.
2. Masuk dengan `ADMIN_PASSWORD`.
3. Tambah tamu: isi nama; slug dan sapaan bisa dibiarkan otomatis.
4. Tamu bisa diedit atau dihapus dari tabel.

Slug harus unik. Jika slug yang diminta sudah dipakai, sistem menambahkan akhiran
angka (`-2`, `-3`, dst.).

## Deploy ke Vercel

1. Import repository ini ke Vercel.
2. Buat Blob store dengan akses **private** dan hubungkan ke project.
3. Set environment variables: `ADMIN_PASSWORD`, lalu `AUTH_SECRET`.
4. Deploy.
5. Seed data awal sekali saja:

   ```bash
   vercel env pull .env.local
   npm run seed -- --force
   ```

6. Isi `NEXT_PUBLIC_SITE_URL` dengan domain produksi (opsional) lalu redeploy.

## Catatan

- File HTML lama sudah dihapus dari repo; riwayatnya tetap ada di git dan
  URL lamanya dilayani oleh route Next.js.
- Deployment GitHub Pages yang lama tidak terpengaruh dan tetap hidup.
- Aset (font, gambar, BGM) ada di `public/assets/`.
