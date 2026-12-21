# Undangan Pernikahan Digital — Pawit & Novi

Website undangan pernikahan digital single-page long scrolling bergaya **Royal Traditional Indonesian Wedding (Palembang & Jawa)** dengan Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, dan Supabase.

## Cara Mengisi Data Placeholder

Semua data yang perlu diisi atau diubah sudah dipusatkan pada satu file konfigurasi:

- [`src/data/wedding.ts`](src/data/wedding.ts):
  - Nama lengkap kedua mempelai dan nama orang tua (`couple.groom`, `couple.bride`)
  - Tanggal, waktu, nama gedung, dan alamat Akad Nikah & Resepsi (`events`)
  - Alamat lengkap & URL embed Google Maps (`location`)
  - Informasi rekening bank & alamat pengiriman kado (`gifts`)
  - Daftar foto galeri (`gallery`) & lagu latar (`music`)

## Musik Latar

File audio instrumental lokal berada di:
- `public/music/wedding-instrumental.mp3`

Anda dapat mengganti file MP3 tersebut dengan lagu instrumental pilihan Anda dengan nama file yang sama.

## Konfigurasi Supabase (RSVP & Ucapan)

1. Buat project di [Supabase](https://supabase.com).
2. Jalankan SQL dari [`supabase/schema.sql`](supabase/schema.sql) di **SQL Editor** Supabase.
3. Salin `.env.example` menjadi `.env.local`, lalu isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

> Catatan: Selama kredensial Supabase belum diisi, form RSVP & Ucapan tetap berjalan menggunakan penyimpanan lokal browser (`localStorage`) sebagai fallback.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Untuk personalisasi nama tamu melalui URL, gunakan parameter `?to=NamaTamu`, misalnya:
`http://localhost:3000/?to=Bapak%20Hendra%20dan%20Ibu`
