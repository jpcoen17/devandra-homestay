# Devandra Homestay Website

Website reservasi profesional untuk **Devandra Homestay Yogyakarta**.

## Tech Stack
- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4
- React Hook Form + Zod (validasi form)
- Sonner (toast), Lucide React (icons)

## Cara Menjalankan

```bash
npm install
npm run dev    # development
npm run build  # production
```

## Edit Informasi Bisnis

Semua info bisnis ada di: `config/site.ts`
- Nomor WhatsApp: `whatsapp: "6285643460906"`
- Harga kamar, fasilitas, FAQ — semuanya di file ini

## Fitur Utama

- Form Reservasi → WhatsApp (dengan validasi check in/out waktu)
- SEO lengkap (metadata, sitemap, robots, JSON-LD schema)
- Mobile-first, responsive
- Galeri dengan lightbox
- Floating WhatsApp button
- Navbar sticky dengan hamburger menu mobile

## Halaman
- `/` — Beranda
- `/rooms` — Pilihan Kamar
- `/facilities` — Fasilitas
- `/reservation` — Form Reservasi (UTAMA)
- `/faq` — FAQ
- `/contact` — Kontak + Maps
