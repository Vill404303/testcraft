# TestCraft — Platform Belajar & Praktik QA Interaktif

Platform belajar **Software Quality Assurance (QA)** terbuka dengan nuansa **Dark Fantasy RPG minimalis** (ala *The Elder Scrolls* × *Alchemy*) yang bisa diakses siapa saja tanpa wajib login, lengkap dengan sistem **XP → Level → Guild Gold (Koin)** untuk membuka **Gelar Profil** dan **Cheatsheet/Template QA**.

## Fitur Utama (MVP)
- **Guild Hall (`/`):** Landing page + *10-Second Trial Quest* (kalkulator potion berbug).
- **Codex — Tomes of QA (`/learn`):** 5 bab kurikulum standar **ISTQB CTFL 4.0 & Roadmap QA Modern** lengkap dengan mini kuis per bab.
- **Alchemy Forge (`/test-design`):** Lab interaktif **Boundary Value Analysis (BVA)** & **Equivalence Partitioning (EP)** dengan penilaian coverage otomatis.
- **Bounty Board (`/bug-hunt`):** Arena berburu bug dengan prinsip *Two Visual Worlds* (shell RPG + target aplikasi web realistis), toggle **Sprint 1 (Clean)** vs **Sprint 2 (Buggy)**, tab **Spec/PRD**, serta **Bug Report Evaluator** (Severity vs Priority, Root Cause, & contoh laporan Senior QA).
- **Arcane Relay (`/api-lab`):** Endpoint REST API nyata (`/api/sandbox/auth` & `/api/sandbox/books`) + Mini REST Client di browser (bisa juga ditembak langsung dari Postman, curl, atau Playwright API).
- **Golem Foundry (`/automation-lab`):** 6 tantangan DOM nyata untuk latihan Playwright/Cypress/Selenium (*Dynamic ID, AJAX Delay, Flaky Button, Overlapped Input, Open Shadow DOM, Nested Iframe*) dengan toggle **Easy (`data-testid`)** vs **Hard**.
- **Guild Vault (`/vault`):** Tukar Guild Gold dari hasil naik level dengan **Gelar Profil** & **Cheatsheet / Template QA** (`.md` & `.csv` siap download).
- **Bilingual (ID / EN):** Tombol ganti bahasa **Indonesia ↔ English** langsung di navbar yang tersimpan otomatis di browser.
- **Hybrid Progress Sync:** Progress tiap pengunjung otomatis tersimpan per browser (`localStorage`), dan bisa di-sync lintas perangkat via **Supabase Auth + PostgreSQL (RLS)**.

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

---

## Menghubungkan Supabase (Opsional untuk Cloud Sync)

1. Buat project baru di Supabase (atau gunakan project yang tersedia).
2. Jalankan file migrasi SQL berikut di Supabase SQL Editor (atau via Supabase MCP):
   - [`supabase/migrations/0001_testcraft_schema.sql`](./supabase/migrations/0001_testcraft_schema.sql)
3. Salin `.env.example` menjadi `.env.local` dan isi kredensial dari **Supabase Dashboard → Settings → API**:

```env
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<publishable-atau-anon-key>
```

---

## Deploy ke GitHub & Vercel

1. Push folder project `testcraft` ke repository GitHub.
2. Import repository di Vercel (Framework Preset: **Next.js**).
3. Tambahkan environment variables `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` di pengaturan Vercel (jika sudah menghubungkan Supabase).
4. Klik **Deploy**!
