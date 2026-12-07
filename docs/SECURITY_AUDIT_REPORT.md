# Laporan Security Audit & Remediasi — TestCraft

> **Tanggal:** 2026-12-07
> **Target:** `c:\Workspace\projects\testcraft` (Next.js App Router + Supabase)
> **Metodologi:** Skill Global `security-audit` (`C:\Users\Vill\.gemini\config\skills\security-audit`) — Source-First, Trust-Boundary & Bounded Local Verification.

---

## Ringkasan Eksekutif

Audit defensif menemukan **1 Critical**, **1 High**, **2 Medium**, dan **1 Low** temuan keamanan nyata pada batas kepercayaan (*trust boundary*), serta **1 catatan Informational** untuk fase pengembangan berikutnya. Seluruh temuan yang dapat diperbaiki di kode dan database telah **diremediasi**.

| ID | Tingkat | Temuan | Lokasi | Status |
| :--- | :--- | :--- | :--- | :--- |
| **AUD-01** | **CRITICAL** | Kerentanan RCE React Flight Protocol pada `next@15.3.2` (CVE-2025-66478 / GHSA-9qr9-h5gf-34mp, CVSS 10.0), PostCSS, Sharp/Tar, & `@supabase/auth-js` | `package.json` | **Diperbaiki** (Upgrade ke `next@16.5.0`, `react@19.3.1`, `@supabase/supabase-js@2.120.0`, `@supabase/ssr@0.12.7` + `npm audit fix`) |
| **AUD-02** | **HIGH** | Kontaminasi & kebocoran data lintas akun di `localStorage` saat logout / ganti akun pada perangkat bersama | `src/context/ProgressContext.tsx` | **Diperbaiki** (Pelacakan `OWNER_KEY` + pembersihan otomatis cache lokal saat `signOut` & `SIGNED_OUT`) |
| **AUD-03** | **MEDIUM** | Privilege tabel Postgres bawaan berlebih pada `anon` & `authenticated` (termasuk `TRUNCATE` yang membypass RLS) + kolom tanpa batas panjang | Supabase `public.user_progress`, `public.bug_reports` | **Diperbaiki** (Migrasi `0002_harden_privileges_and_constraints.sql` diterapkan & diverifikasi) |
| **AUD-04** | **MEDIUM** | `<iframe>` `srcDoc` tanpa atribut `sandbox` (berjalan same-origin) & belum adanya header anti-clickjacking / security headers | `src/app/automation-lab/page.tsx`, `next.config.ts` | **Diperbaiki** (`sandbox="allow-scripts"` + `X-Frame-Options: DENY`, `CSP frame-ancestors 'none'`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`) |
| **AUD-05** | **LOW** | Klien Arcane Relay mengizinkan `fetch(url)` tanpa pembatasan prefix `/api/sandbox/` & endpoint sandbox belum mengatur `Cache-Control: no-store` serta batas panjang input | `src/app/api-lab/page.tsx`, `src/app/api/sandbox/*` | **Diperbaiki** (Strict prefix `/api/sandbox/`, `Cache-Control: no-store`, validasi `id` numerik, & batas panjang payload) |
| **AUD-06** | **INFO** | Ekonomi XP & Guild Gold saat ini dikalkulasi di sisi klien (*self-impact*) | `src/context/ProgressContext.tsx`, `public.user_progress` | **Catatan Fase 3** (Aman untuk platform belajar mandiri; pindahkan kalkulasi XP/Gold ke server jika kelak menambah Leaderboard publik) |

---

## Detail Temuan & Bukti Perbaikan

### AUD-01 (CRITICAL) — Kerentanan Framework & Dependensi
- **Bukti:** `npm audit` melaporkan 6 kerentanan termasuk **GHSA-9qr9-h5gf-34mp (CVSS 10.0 RCE)** pada `next@15.3.2` dan **GHSA-8r88-6cj9-9fh5** pada `@supabase/auth-js`.
- **Dampak:** Penyerang tidak terautentikasi berpotensi mengeksekusi kode jarak jauh pada server Next.js.
- **Perbaikan:** Pin versi terpatch di `package.json`: `next@16.5.0`, `react@19.3.1`, `react-dom@19.3.1`, `@supabase/supabase-js@2.120.0`, `@supabase/ssr@0.12.7` serta jalankan `npm audit fix`.

### AUD-02 (HIGH) — Kontaminasi `localStorage` Lintas Akun
- **Bukti:** Sebelumnya `signOutUser()` tidak menghapus `testcraft_progress_v1` dan `loadAndMergeForUser()` selalu menggabungkan `localStorage` ke akun yang baru login. Pada komputer bersama, progress & `bugReports` milik User A akan bocor dan tertulis ke akun User B.
- **Perbaikan:** Menambahkan `OWNER_KEY` (`testcraft_progress_owner_v1`), hanya mengizinkan merge jika data lokal berasal dari Guest (`null`) atau `user.id` yang sama, serta menghapus cache lokal secara tuntas saat logout (`signOutUser` & event `SIGNED_OUT`).

### AUD-03 (MEDIUM) — Privilege Tabel Postgres & Batas Penyimpanan
- **Bukti:** Query `information_schema.role_table_grants` menemukan role `anon` mewarisi privilege `TRUNCATE, DELETE, INSERT, UPDATE, SELECT, TRIGGER, REFERENCES` dan `authenticated` mewarisi `TRUNCATE, TRIGGER, REFERENCES`. Di PostgreSQL, `TRUNCATE` tidak dicegah oleh RLS.
- **Perbaikan:** Migrasi `0002_harden_privileges_and_constraints.sql` mencabut seluruh hak dari `anon` & `public`, mencabut `TRUNCATE, TRIGGER, REFERENCES` (dan `DELETE` pada `user_progress`) dari `authenticated`, serta menambahkan constraint `CHECK` batas panjang kolom & array.

### AUD-04 (MEDIUM) — Isolasi Iframe & HTTP Security Headers
- **Bukti:** `<iframe srcDoc={iframeDoc}>` tanpa `sandbox` berjalan di origin yang sama dengan aplikasi utama, dan `next.config.ts` belum menetapkan `frame-ancestors` / `X-Frame-Options`.
- **Perbaikan:** Menambahkan `sandbox="allow-scripts"` (tanpa `allow-same-origin`) pada iframe Automation Lab serta menambahkan `X-Frame-Options: DENY`, `Content-Security-Policy: frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, dan `poweredByHeader: false` di `next.config.ts`.

### AUD-05 (LOW) — Pembatasan URL API Relay & Hardening Route Sandbox
- **Bukti:** `fetch(url)` di `/api-lab` menerima URL bebas yang berisiko mengirim header `Authorization` keluar dari namespace `/api/sandbox/`; route `/api/sandbox/auth` tidak menyertakan `Cache-Control: no-store`.
- **Perbaikan:** Validasi ketat prefix `/api/sandbox/` (menolak `//` dan `..`), menambahkan `Cache-Control: no-store`, validasi regex `^\d{1,6}$` pada `?id=`, dan pembatasan panjang string input JSON.
