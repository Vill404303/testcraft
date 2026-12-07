# Blueprint Desain Web, Alur & Arsitektur — TestCraft

> **Nama Produk:** **TestCraft**
> **Tagline:** *Belajar QA dari Fondasi sampai Praktik Nyata — Gratis, Interaktif, Bisa Diakses Siapa Saja.*
> **Folder Project:** `c:\Workspace\projects\testcraft`

---

## 1. Visi & Prinsip Utama TestCraft

1. **Terpadu (All-in-One Learning Journey):** Menggabungkan teori standar industri (**ISTQB CTFL 4.0 + Modern QA Roadmap**) dengan praktik langsung (*Test Design*, *Bug Hunting*, *API Testing*, *Automation Lab*) dalam satu web — menyelesaikan masalah belajar QA yang selama ini terpecah di banyak situs.
2. **Akses Terbuka & Tanpa Hambatan (*Zero-Friction*):** Siapa pun bisa langsung masuk dan praktik tanpa wajib membuat akun di awal.
3. **Progress Pribadi Otomatis Tersimpan (*Hybrid Sync*):**
   - **Mode Tamu (Tanpa Login):** Progress tiap pengunjung otomatis tersimpan di browser mereka (`localStorage`).
   - **Mode Akun (Login Opsional via Supabase Auth):** Pengunjung bisa login kapan saja (Google / GitHub / Email) agar progress lokal otomatis di-*merge* ke database **Supabase** dan sinkron antar perangkat (Laptop ↔ HP) tanpa takut hilang saat hapus cache.
4. **Ramah Pemula Indonesia, Istilah Standar Industri:** Penjelasan dalam Bahasa Indonesia yang mudah dipahami, namun tetap mempertahankan terminologi QA internasional (*Boundary Value Analysis*, *Severity vs Priority*, *Regression*, *Locator*, *Flaky Test*) agar siap kerja.

---

## 2. Arsitektur Informasi (Sitemap)

```mermaid
flowchart TD
    Home["Landing Page (/)"]
    Home --> Learn["Jalur Belajar QA (/learn)"]
    Home --> TestStudio["Test Design Studio (/test-design)"]
    Home --> BugHunt["Bug Hunting Arena (/bug-hunt)"]
    Home --> ApiLab["API Sandbox (/api-lab)"]
    Home --> AutoLab["Automation Lab (/automation-lab)"]
    Home --> Profile["Dashboard Progress (/progress)"]

    Learn --> L1["1. QA Mindset & 7 Prinsip Testing"]
    Learn --> L2["2. SDLC, STLC & Jenis Testing"]
    Learn --> L3["3. Teknik Test Design (EP, BVA, Decision Table)"]
    Learn --> L4["4. Defect Lifecycle & Bug Reporting"]
    Learn --> L5["5. Dasar API & Web Automation"]

    TestStudio --> T1["Lab Boundary Value Analysis (BVA)"]
    TestStudio --> T2["Lab Equivalence Partitioning (EP)"]
    TestStudio --> T3["Lab Skenario BDD (Given-When-Then)"]

    BugHunt --> B1["Case 1: Form Registrasi Akun"]
    BugHunt --> B2["Case 2: Mini E-Commerce Cart"]
    BugHunt --> B3["Case 3: Aplikasi Booking / Absensi Mini"]

    AutoLab --> A1["Basic Elements (Form, Alert, Modal, Table)"]
    AutoLab --> A2["Async & Flaky (Dynamic ID, AJAX Wait, Flaky Button)"]
    AutoLab --> A3["Complex DOM (Shadow DOM, Iframe, Drag & Drop, Upload)"]
```

---

## 3. Alur Pengguna (User Flows)

### 3.1 Alur Pengunjung & Penyimpanan Progress (Hybrid LocalStorage + Supabase)
Setiap orang yang membuka **TestCraft** punya progress sendiri-sendiri yang tersimpan otomatis.

```mermaid
flowchart TD
    Open["Pengunjung Buka TestCraft"] --> CheckAuth{"Sudah Login?"}
    CheckAuth -->|"Belum (Guest)"| LoadLocal["Muat Progress dari LocalStorage Browser"]
    CheckAuth -->|"Sudah"| LoadCloud["Muat Progress dari Supabase DB"]

    LoadLocal --> Activity["Belajar Materi / Cari Bug / Latihan Test Design"]
    LoadCloud --> Activity

    Activity --> Save{"Status User?"}
    Save -->|"Guest"| SaveLocal["Simpan Otomatis ke LocalStorage"]
    Save -->|"Logged In"| SaveCloud["Simpan Otomatis ke Supabase + Cache Lokal"]

    SaveLocal --> PromptSync["Banner Halus: Login untuk Simpan Progress Lintas Device"]
    PromptSync -->|"Klik Login (Google/GitHub/Email)"| Merge["Merge Progress LocalStorage -> Supabase DB"]
    Merge --> LoadCloud
```

### 3.2 Alur Belajar Bertahap (Guided QA Journey)
Mengikuti urutan belajar QA yang benar berdasarkan standar ISTQB & industri:

```mermaid
flowchart LR
    Step1["1. Fondasi Manual QA"] --> Step2["2. Test Design Studio (EP & BVA)"]
    Step2 --> Step3["3. Bug Hunting Arena (Sprint 1 vs Sprint 2)"]
    Step3 --> Step4["4. API Testing Sandbox"]
    Step4 --> Step5["5. Web Automation Lab"]
```

### 3.3 Alur Bug Hunting Arena (Fitur Unggulan — Terinspirasi SauceDemo, Realbugz, NotQuality)
Setiap studi kasus punya **2 Mode Sprint**:
- **Sprint 1 (Clean Mode):** Aplikasi berjalan sesuai *Spec/PRD* → cocok untuk latihan menulis *Test Case* & *Automation* baseline.
- **Sprint 2 (Buggy Mode — Regression/Bug Hunt):** Aplikasi yang sama mengalami *update* dengan 5–8 bug tersembunyi (UI, validasi, kalkulasi, *edge case*) → user membandingkan dengan *Spec/PRD* lalu melaporkan bug.

```mermaid
flowchart TD
    PickCase["Pilih Studi Kasus (misal: Mini E-Commerce)"] --> Mode["Toggle Mode: Sprint 1 (Clean) / Sprint 2 (Buggy)"]
    Mode --> ReadSpec["Baca Spec / Acceptance Criteria di Panel Kiri"]
    ReadSpec --> TestApp["Eksplorasi & Uji Mini-App Interaktif"]
    TestApp --> Spot{"Menemukan Ketidaksesuaian dengan Spec?"}
    Spot -->|"Buntu"| Hint["Buka Hint Bertahap (Level 1 -> Level 2)"]
    Hint --> TestApp
    Spot -->|"Ya"| Draft["Isi Form Bug Report (Area, Kategori, Severity, Priority, Steps, Expected vs Actual)"]
    Draft --> Eval["Sistem Evaluasi Laporan Bug"]
    Eval --> Match{"Cocok dengan Bug Tersembunyi?"}
    Match -->|"Cocok"| Reward["Bug Tercatat Found + Skor Triage + Root Cause + Contoh Report Ideal"]
    Match -->|"Belum Tepat"| Feedback["Dapat Feedback Perbaikan (misal: cek Severity vs Priority)"]
    Feedback --> TestApp
    Reward --> AutoSave["Progress Otomatis Tersimpan (LocalStorage / Supabase)"]
```

### 3.4 Alur Test Design Studio (Latihan EP & BVA Interaktif)
Melatih keahlian paling dicari saat interview QA & ujian ISTQB:
1. User membaca aturan bisnis singkat (contoh: *"Voucher berlaku untuk belanja Rp100.000 s/d Rp500.000"*).
2. User memasukkan kumpulan angka/input uji (*test data*) yang menurut mereka mencakup seluruh batas kritis & partisi valid/tidak valid.
3. Sistem mengevaluasi **Test Coverage** (apakah mencakup `99.999`, `100.000`, `500.000`, `500.001`, dan nilai valid di tengah) serta memberi skor efisiensi (tidak kebanyakan data redundan).

### 3.5 Alur API Sandbox & Automation Lab
- **API Sandbox (`/api-lab`):** Menyediakan **REST API nyata** (Next.js Route Handlers di `/api/sandbox/...`) lengkap dengan dokumentasi interaktif & *Mini API Client* di browser — sekaligus bisa langsung ditembak dari **Postman**, **curl**, atau **Playwright API** di laptop user!
- **Automation Lab (`/automation-lab`):** Menyediakan halaman komponen menantang (*Dynamic ID, AJAX Delay, Overlapped Element, Shadow DOM, Iframe, Flaky Button*) dengan toggle **Easy** (`data-testid` lengkap) vs **Hard** (tanpa `data-testid`), plus contoh *snippet* Playwright/Cypress.

---

## 4. Wireframe Utama

### 4.1 Landing Page (`/`)
```text
+-----------------------------------------------------------------------+
| [Logo TestCraft]  Learn  Test Design  Bug Hunt  API  Auto   [Theme][Login]
+-----------------------------------------------------------------------+
|  [Gratis • Tanpa Wajib Login • Progress Tersimpan Otomatis]           |
|                                                                       |
|  Kuasai Ilmu QA dari Teori        +---------------------------------+ |
|  hingga Praktik Nyata.            | COBA LANGSUNG (MINI BUG DEMO)   | |
|                                   | Spec: Diskon 10% min. Rp100.000 | |
|  Belajar Manual QA, BVA/EP,       | Input Harga: [ 50000  ] [Hitung]| |
|  Bug Reporting, API, sampai       | Hasil: Rp 45.000  <-- Ada Bug!  | |
|  Automation dalam satu tempat.    | [Tandai Sebagai Bug!] (0/1)     | |
|                                   +---------------------------------+ |
|  [Mulai Jalur Belajar ->]  [Langsung ke Bug Hunt]                     |
+-----------------------------------------------------------------------+
|  5 PILAR TESTCRAFT (Bento Grid)                                       |
|  [1. Roadmap Materi] [2. Test Design EP/BVA] [3. Bug Hunting Arena]   |
|  [4. Real API Sandbox (Bisa pakai Postman)]  [5. Automation Lab]      |
+-----------------------------------------------------------------------+
|  PROGRESS KAMU SAAT INI (muncul otomatis jika sudah mulai belajar)    |
|  [===------- 30% Selesai]  Bug Ditemukan: 4/15  |  [Lanjutkan ->]     |
+-----------------------------------------------------------------------+
```

### 4.2 Bug Hunting Arena — Split-Screen Workspace (`/bug-hunt/[slug]`)
```text
+-----------------------------------------------------------------------+
| <- Kembali | Mini E-Commerce | Mode: [Sprint 1] [Sprint 2: Buggy] | 2/5
+--------------------------------------------+--------------------------+
| PANEL KIRI (58%): TARGET APP & SPEC        | PANEL KANAN (42%): QA    |
| [Tab: Mini-App] [Tab: Spec / PRD (5 Rule)] | [Lapor Bug] [Temuan] [?] |
| +----------------------------------------+ |                          |
| | shop.testcraft.demo        [Reset App] | | Checklist Bug (2/5):     |
| +----------------------------------------+ | [v] Diskon minus         |
| |                                        | | [v] Qty bisa 0           |
| |  (Mini E-Commerce interaktif dengan    | | [ ] Bug tersembunyi #3   |
| |   produk, keranjang, promo, checkout)  | |                          |
| |                                        | | --- Form Bug Report ---  |
| |  Subtotal : Rp 150.000                 | | Area: [Keranjang      v] |
| |  Promo    : [DISKON999] [Terapkan]     | | Tipe: [Fungsional     v] |
| |  Total    : Rp -50.000                 | | Severity: [Critical   v] |
| |                                        | | Priority: [High       v] |
| |                                        | | Steps & Expected/Actual: |
| |                                        | | [______________________] |
| |                                        | | [Kirim & Nilai Laporan]  |
| +----------------------------------------+ |                          |
+--------------------------------------------+--------------------------+
```

---

## 5. Design System — Refined Dark Fantasy RPG ("Elder Scrolls × Craftsmanship")

### Prinsip Anti-Norak & Anti-Bingung (3 Aturan Emas)
Agar nuansa **RPG / Witchcraft / Elder Scrolls (Skyrim) / Medieval** terasa kuat, berkelas, tapi tetap sangat mudah dipahami oleh pemula QA:
1. **Minimalis Seperti UI Skyrim, Bukan Clipart Medieval Ramai:**
   - Menggunakan latar batu obsidian gelap yang tenang, garis tipis (*hairline*) emas antik (`1px`), ornamen sudut geometris halus (diamond filigree), dan ruang kosong (*whitespace*) lega. Tanpa tekstur kertas kusam berlebihan, tanpa animasi mencolok, dan tanpa ikon emoji.
2. **Dua Dunia Visual (*Two Visual Worlds*):**
   - **Guild Shell (Navigasi, Materi, Quest Board, Bug Report, Progress):** Menggunakan tema *Dark Fantasy RPG* yang atmosferik dan elegan.
   - **Target Mini-App di dalam Bug Hunt & Automation Lab:** Tetap tampil sebagai **aplikasi web modern yang realistis** (di dalam bingkai *"Scrying Window / Browser Frame"*), supaya pengguna tetap berlatih menguji UI software dunia nyata!
3. **Label Ganda (*Dual-Labeling*) yang Jelas:**
   - Setiap elemen RPG selalu dipasangkan dengan istilah QA aslinya agar pemula tidak bingung (misal: **Bounty Board** · *Bug Hunting Arena*, **Alchemy Forge** · *Test Design BVA & EP*).

### Pemetaan Istilah RPG ↔ QA
| Konsep QA Nyata | Nuansa RPG di TestCraft | Fungsi |
| :--- | :--- | :--- |
| **Kurikulum & Materi (`/learn`)** | **Codex / Tomes of QA** | Modul teori bertahap (ISTQB & Roadmap QA) |
| **Test Design Studio (`/test-design`)** | **Alchemy Forge** | Meracik kombinasi input uji presisi (BVA & EP) |
| **Bug Hunting Arena (`/bug-hunt`)** | **Bounty Board** | Kontrak berburu bug (Novice / Adept / Master) + *Scroll of Spec (PRD)* |
| **API Sandbox (`/api-lab`)** | **Arcane Relay** | Mengirim request REST API & memeriksa respons |
| **Automation Lab (`/automation-lab`)** | **Golem Foundry** | Melatih script otomatisasi (Playwright / Cypress) |
| **User Progress & Level** | **Guild Rank & XP** | *Apprentice → Bug Hunter → QA Ranger → Master Craftsman → Archmage of Quality* |
| **Badges / Pencapaian** | **Guild Seals / Relics** | Lencana pencapaian (*Boundary Seeker*, *First Blood Bug*, *Shadow DOM Walker*) |

### Sistem Progresi XP → Level → Guild Gold (Koin)
- Setiap menyelesaikan **Trial Quest, Bab Codex + Kuis, Lab BVA/EP, Bug Hunt, Misi API, atau Automation Lab**, pengguna mendapatkan **XP**.
- Setiap kali **Level Up** (`Lv. 2` s/d `Lv. 7`), pengguna otomatis menerima hadiah **Guild Gold** (`+100` hingga `+400 Gold`) serta bonus koin kecil saat triage bug tepat (`Severity` & `Priority` akurat).
- **Kegunaan Guild Gold di Guild Vault (`/vault`):**
  1. **Gelar Profil (*Guild Titles*):** Membuka & memasang gelar khusus di navbar HUD & profil (contoh: *Keeper of the Spec*, *Boundary Alchemist*, *Bug Slayer*, *Flaky Test Tamer*, *Archmage of Quality*).
  2. **Cheatsheet & Template QA Profesional:** Membuka, membaca, dan mengunduh file `.md` / `.csv` siap pakai untuk kerja & wawancara (*Template Bug Report Jira*, *Template Test Case CSV*, *Cheatsheet BVA & EP ISTQB*, *Cheatsheet Locator Playwright*).

### Palet Warna ("Obsidian Guild Hall" & "Vellum Grimoire")
| Peran | Dark Mode — Obsidian Hall *(Default)* | Light Mode — Vellum Grimoire | Fungsi |
| :--- | :--- | :--- | :--- |
| **Background** | `#0D0E11` (Obsidian Stone) | `#F5F1E6` (Clean Warm Vellum) | Latar utama halaman |
| **Surface / Card** | `#16171C` (Carved Slate) | `#FCFBF7` (Ivory Paper) | Kartu quest, panel workspace |
| **Elevated Surface** | `#1E2028` (Polished Basalt) | `#EFE9DA` (Layered Vellum) | Modal, dropdown, hover state |
| **Border / Hairline** | `#2C2A27` / `#C8A45D` (30%) | `#DCD4C0` / `#9A742B` (35%) | Garis bingkai tipis elegan |
| **Primary Accent** | `#C8A45D` (Burnished Antique Gold) | `#9A742B` (Deep Antique Gold) | CTA utama, rank, border aktif |
| **Secondary Accent** | `#5B9A8B` (Muted Alchemy Teal) | `#2F6F62` (Forest Alchemy) | Aksen witchcraft/arcane yang tenang |
| **Text Primary** | `#EFE9DC` (Warm Parchment Ivory) | `#1C1917` (Charcoal Ink) | Judul & teks bacaan (kontras > 12:1) |
| **Text Muted** | `#9E9789` (Aged Stone) | `#57534E` (Stone Ink) | Sub-judul, metadata, hint |
| **Status: Pass / Quest Done** | `#34A876` (Alchemy Emerald) | `#1E7E55` (Emerald Ink) | Test passed, bug ditemukan |
| **Status: Bug / Critical** | `#C94A52` (Crimson Wax Seal) | `#A62C34` (Wax Red) | Bug alert, severity critical |
| **Status: Warning / Flaky** | `#D99B38` (Amber Torch) | `#A86B14` (Ochre Ink) | Hint, severity medium, flaky state |
| **Status: API / Arcane Info** | `#4E8EC9` (Sapphire Rune) | `#2A6399` (Sapphire Ink) | HTTP GET, info badge |

### Tipografi
- **Judul & Banner RPG:** `Cinzel` *(Google Fonts)* — serif monumental ala *The Elder Scrolls / Skyrim*, tegas dan elegan tanpa terlihat jadul.
- **Teks Materi, Form & UI:** `Inter` *(Google Fonts)* — ultra-bersih dan super nyaman dibaca untuk materi panjang maupun form bug report.
- **Kode, Locator, JSON, HTTP Status:** `JetBrains Mono` *(Google Fonts)* — memisahkan elemen teknis secara tajam.

### Standar Ikon, Responsif & Aksesibilitas
- **Ikonografi:** **Lucide Icons** (stroke tipis `1.5px` — sangat cocok dengan garis emas tipis ala Skyrim, 100% SVG, tanpa emoji sebagai ikon UI).
- **Responsif:** Desktop (`1280px+` split-screen workspace), Tablet (`768px`), Mobile (`375px` tab switcher rapi).
- **Aksesibilitas:** Kontras ≥ 4.5:1 di kedua mode, *focus ring* emas yang jelas untuk navigasi keyboard, dukungan `prefers-reduced-motion`, serta `data-testid` konsisten di seluruh komponen.

---

## 6. Rekomendasi Tools & Tech Stack (100% Gratis / Free Tier)

Semua tools di bawah ini **gratis** dan sangat cocok dengan akun **Vercel** & **Supabase** yang sudah kamu miliki:

| Layer | Tool / Teknologi | Biaya | Alasan Pemilihan |
| :--- | :--- | :--- | :--- |
| **Framework Full-Stack** | **Next.js (App Router) + TypeScript** | Gratis (Open Source) | Pasangan terbaik untuk Vercel; satu repo bisa handle Frontend UI **sekaligus** Real API Sandbox (`/api/sandbox/*`) yang bisa dites pakai Postman/Playwright. |
| **Styling & UI** | **Tailwind CSS + shadcn/ui + Lucide Icons** | Gratis (Open Source) | Desain cepat, rapi, aksesibel, mudah buat Dark/Light mode & split-screen workspace. |
| **Hosting & Deployment** | **Vercel (Hobby Plan)** | Gratis *(sudah punya)* | Auto-deploy dari GitHub, HTTPS otomatis, cepat diakses global, mendukung Next.js API Routes. |
| **Database & Auth** | **Supabase (Free Tier)** | Gratis *(sudah punya)* | Menyimpan progress tiap user lintas perangkat (PostgreSQL + RLS) & Auth (Google / GitHub / Magic Link Email). |
| **Guest Storage** | **Browser `localStorage` + Zustand/Context** | Gratis (Built-in) | Progress pengunjung tanpa login langsung tersimpan per browser, nol beban ke database sampai mereka memilih login/sync. |
| **Konten Materi** | **Static TypeScript / MDX di Repo** | Gratis | Materi, daftar bug, dan skenario disimpan di kode agar super cepat, SEO bagus, dan **tidak memakan kuota database Supabase**. |
| **Source Code & CI/CD** | **GitHub + GitHub Actions** | Gratis | Hosting repo + menjalankan test otomatis (termasuk contoh **Playwright** untuk menguji TestCraft sendiri). |
| **Font & Analytics** | **Google Fonts (`next/font`) + Vercel Analytics** | Gratis | Font teroptimasi otomatis tanpa layout shift + statistik pengunjung gratis. |

### Strategi Hemat & Aman untuk Supabase Free Tier
1. **Materi & Soal di Codebase, Progress User di Supabase:** Database hanya menyimpan tabel ringan (`profiles`, `lesson_progress`, `bug_findings`, `challenge_scores`), sehingga muat untuk ribuan pengguna di Free Tier (500 MB DB).
2. **Row Level Security (RLS) Wajib Aktif:** Setiap user hanya bisa membaca dan mengubah progress miliknya sendiri (`auth.uid() = user_id`).
3. **API Sandbox Tanpa Kotorin Database Utama:** Endpoint `/api/sandbox/...` untuk latihan Postman/API bisa pakai *stateless mock* / *in-memory per-session token* (atau isolasi khusus), sehingga aman meski ditembak ribuan request publik tanpa merusak data user lain.

---

## 7. Rencana Pengerjaan Bertahap (Roadmap)

- **Fase 1 (MVP — Siap Online & Dipakai Publik):**
  - Setup Next.js + Tailwind + shadcn/ui + Supabase client & skema tabel progress (dengan RLS).
  - Landing Page **TestCraft** + Mini-Bug Demo interaktif.
  - Sistem **Hybrid Progress** (otomatis simpan di `localStorage` untuk Guest + Login Supabase untuk Sync).
  - **Jalur Belajar (`/learn`):** 4–5 modul inti QA + mini kuis.
  - **Test Design Studio (`/test-design`):** 2 lab interaktif (BVA & EP).
  - **Bug Hunting Arena (`/bug-hunt`):** 2 studi kasus lengkap (Form Registrasi & Mini E-Commerce) dengan mode *Sprint 1 Clean* vs *Sprint 2 Buggy* + Evaluator Bug Report.
  - **Automation Lab (`/automation-lab`):** 6 komponen wajib (Form, Dynamic ID, AJAX Delay, Flaky Button, Shadow DOM, Iframe) dengan mode Easy/Hard.
  - Deploy ke **Vercel**.
- **Fase 2 (Pengayaan):**
  - **API Testing Sandbox (`/api-lab`):** Real mock REST API (`/api/sandbox/*`) + Mini API Client di browser + dokumentasi OpenAPI/Swagger mini.
  - Tambah studi kasus Bug Hunt ke-3 (Aplikasi Booking / HRIS Absensi Mini).
  - Dashboard Progress lengkap + Badge pencapaian + Export Ringkasan Belajar.
