# RuangRupa — Organic Tech Agency

Website agensi multi-halaman dengan Next.js 14 App Router, Tailwind CSS, Framer Motion, dan Supabase.

## Menjalankan lokal

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` di `.env.local` dengan kredensial proyek Supabase. Jangan pernah menaruh `service_role` key di variabel `NEXT_PUBLIC_*`.

Jalankan [schema.sql](./supabase/schema.sql) di Supabase SQL Editor. Tabel `projects` dibaca secara publik; formulir hanya mendapat izin insert ke `inquiries`, sedangkan pembacaan data inquiry tetap dibatasi.

Tanpa konfigurasi Supabase, halaman proyek menampilkan contoh visual dan form kontak menyampaikan pesan konfigurasi yang jelas. Setelah Supabase siap, halaman proyek membaca data dari tabel dan formulir menyimpan inquiry melalui `/api/inquiries`.

## Struktur

```text
app/
  about/page.js
  api/inquiries/route.js
  contact/page.js
  project/page.js
  globals.css
  layout.js
  page.js
components/
  ContactForm.js
  Footer.js
  Icons.js
  Navbar.js
  PageTransition.js
  Reveal.js
  ServiceTicker.js
lib/
  supabaseClient.js
supabase/
  schema.sql
```

Deploy langsung ke Vercel sebagai proyek Next.js dan tambahkan dua environment variables Supabase yang sama di pengaturan proyek Vercel.
