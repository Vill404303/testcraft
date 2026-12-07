# Riset Referensi QA & Benchmark Platform Belajar QA

> Dokumen ini merangkum kurikulum standar industri QA (ISTQB CTFL 4.0 & Roadmap QA Modern) serta analisis platform latihan QA populer di internet sebagai dasar penyempurnaan desain web kita.

---

## 1. Memahami Ilmu QA & Kurikulum Standar Industri

Berdasarkan **ISTQB Certified Tester Foundation Level (CTFL) v4.0** dan **Modern QA Engineer Roadmap**, belajar QA yang benar **tidak langsung loncat ke automation**, melainkan bertahap dari pola pikir (*QA Mindset*) sampai teknis:

### Tahap 1: Fondasi & Manual Testing (Wajib Kuat di Awal)
1. **Testing Fundamentals (7 Testing Principles):**
   - Testing menunjukkan adanya defect, bukan membuktikan tidak ada defect.
   - *Exhaustive testing is impossible* (tidak mungkin menguji semua kombinasi → perlu teknik desain tes).
   - *Early testing saves time and money* (*Shift-Left*).
   - *Defect clustering* (bug sering menumpuk di modul tertentu).
   - *Pesticide paradox* (test case yang sama terus-menerus lama-lama tidak menemukan bug baru).
   - *Testing is context dependent*.
   - *Absence-of-errors fallacy* (bebas bug ≠ memenuhi kebutuhan user).
2. **SDLC & STLC:** Peran QA di Agile/Scrum (dari *Requirement Review* sampai *Regression* & *UAT*), serta Test Levels (Unit, Integration, System, Acceptance) dan Test Types (Functional, Non-Functional, Smoke, Sanity, Regression, Exploratory).
3. **Test Design Techniques (Bobot Terbesar di ISTQB — 27.5%):**
   - **Equivalence Partitioning (EP):** Membagi input ke kelompok valid & tidak valid agar efisien.
   - **Boundary Value Analysis (BVA):** Menguji nilai batas (min-1, min, min+1, max-1, max, max+1) — tempat bug paling sering muncul.
   - **Decision Table Testing:** Menguji kombinasi aturan bisnis/kondisi.
   - **State Transition Testing:** Menguji perubahan status (misal: Order `Pending -> Paid -> Shipped -> Completed/Cancelled`).
   - **BDD / Gherkin:** Menulis skenario dengan format `Given - When - Then`.
4. **Defect Lifecycle & Bug Reporting:**
   - Siklus bug: `New -> Open -> Assigned -> In Progress -> Fixed -> Retest -> Verified/Closed` (atau `Reopened`).
   - Membedakan **Severity** (dampak teknis/bisnis) vs **Priority** (urgensi perbaikan).
   - Struktur Bug Report profesional: Title, Environment, Precondition, Steps to Reproduce, Expected Result, Actual Result, Evidence.

### Tahap 2: API Testing
- Memahami **HTTP Methods** (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), **Status Codes** (`200/201`, `400/401/403/404/422`, `500`), Headers, Auth Token (Bearer/Cookie), Payload JSON, dan membaca dokumentasi **Swagger/OpenAPI**.
- Tools populer: Postman, Insomnia, Playwright API, RestAssured.

### Tahap 3: Web Automation Testing
- **Dasar Teknis:** Struktur HTML/DOM, strategi Locator yang tangguh (`getByRole`, `data-testid`, CSS Selector, XPath), dan konsep **Explicit Wait** (menghindari *flaky test*).
- **Framework Modern:** **Playwright** (paling cepat berkembang), Cypress, Selenium.
- **Arsitektur:** Page Object Model (POM), Git/GitHub, dan integrasi CI/CD (GitHub Actions).

### Tahap 4: Non-Functional (Pengenalan)
- Dasar **UX/Usability Testing**, **Accessibility (a11y)**, dasar **Web Security** (XSS, SQLi, Broken Access Control), dan **Performance** (Load/Stress basics).

---

## 2. Benchmark Platform QA Populer di Internet

| Platform | Fokus Utama | Fitur Unggulan yang Bisa Dipelajari | Kelemahan / Celah |
| :--- | :--- | :--- | :--- |
| **Practice Software Testing (Toolshop)** (`practicesoftwaretesting.com`) | Full-stack E-Commerce QA (Manual, Automation, API) | Punya mode **Bug Hunting** & simulasi versi *sprint* yang memunculkan bug regresi; punya Swagger API. | Tidak ada panduan belajar bertahap untuk pemula dari nol. |
| **SauceDemo** (`saucedemo.com`) | E-Commerce Sandbox untuk Manual & Automation | Sangat cerdas dengan **User Personas** (`standard_user`, `problem_user`, `performance_glitch_user`, `error_user`) untuk memicu skenario bug berbeda di 1 app. | Tidak ada evaluator/feedback apakah bug ditemukan; fokus murni target app saja. |
| **AcademyBugs** (`academybugs.com`) | Manual Bug Hunting untuk Pemula | E-commerce penuh bug visual, fungsional, konten & performa; ada pengecekan apakah bug berhasil ditemukan. | UI agak tua; tidak ada latihan API atau Automation obstacle. |
| **Realbugz** (`realbugz.com`) | Bug Hunting Simulator Berbasis Requirement | Membandingkan perilaku aplikasi nyata dengan **spesifikasi/requirement**; variasi tugas (form, artikel, store, API, SQL). | Visual sangat minimalis, kurang terasa seperti *learning journey* utuh. |
| **NotQuality** (`notquality.com`) | Advanced Bug Hunting & Triage | Menilai **kualitas laporan bug** (coverage, severity triage, steps to reproduce), bukan sekadar ketemu/tidak. | Terlalu menantang untuk pemula yang baru mulai dari nol. |
| **UI Testing Playground** (`uitestingplayground.com`) & **The Internet (Herokuapp)** | Obstacle Course Web Automation | Tantangan spesifik yang nyata di industri: Dynamic ID, Load Delay, AJAX Data, Hidden Layers, Overlapped Element, Shadow DOM, Iframe, Stale Element. | Tampilan sangat polos/jadul; nol konteks materi untuk pemula. |
| **Restful-Booker** (`restful-booker.herokuapp.com`) | API Testing Sandbox | Simulasi REST API booking hotel lengkap dengan CRUD, Auth token, dan bug yang disengaja. | Butuh tool eksternal (Postman/curl); belum ada interactive runner di web. |

> **Temuan Penting soal Penamaan:** Domain **`qaplayground.com`** ternyata **sudah ada di internet**! Sebaiknya kita pilih nama brand lain yang lebih unik agar tidak bentrok.

---

## 3. Celah Pasar & Peluang Diferensiasi Web Kita

Dari riset di atas, masalah terbesar orang yang belajar QA (terutama pemula di Indonesia) adalah:
1. **Terpecah-pecah (Fragmented):** Harus buka 5–6 website berbeda untuk baca teori, latihan test case, latihan bug hunting, latihan API, dan latihan automation.
2. **Information Overload:** Bingung mulai dari mana dan mana yang penting dulu (Manual → API → Automation).
3. **Kurang Umpan Balik (No Feedback Loop):** Di situs seperti SauceDemo atau Herokuapp, pemula tidak tahu apakah test case atau bug report yang mereka buat sudah benar sesuai standar industri.
4. **Hampir Semua Berbahasa Inggris Penuh:** Belum banyak platform latihan QA interaktif modern yang ramah untuk pembaca Indonesia (dengan tetap mempertahankan istilah QA standar Inggris seperti *Boundary Value Analysis*, *Severity*, *Regression*, dll.).

### Ide Fitur Kunci Hasil Riset untuk Kita Terapkan:
1. **Satu Aplikasi Target, Dua Mode (Terinspirasi SauceDemo & Toolshop):**
   - **Clean Mode (Sprint 1):** Aplikasi berjalan normal → cocok untuk latihan menulis *Test Case* & membuat *Automation Script* awal.
   - **Buggy Mode (Sprint 2 — Regression/Bug Hunt):** Aplikasi yang sama tiba-tiba punya bug fungsional/UI/kalkulasi/validasi → cocok untuk latihan *Bug Hunting* & *Regression Testing*!
2. **Panel Spec / Requirement (PRD) di Samping Mini-App (Terinspirasi Realbugz):**
   - Mengajarkan prinsip QA paling penting: *"Bug adalah ketidaksesuaian antara Actual Result dan Requirement/Spec."*
3. **Test Design Lab Interaktif (BVA & EP Playground — Sesuai ISTQB CTFL 4.0):**
   - Latihan interaktif menentukan *test data* terbaik untuk skenario batas (contoh: umur 18–60 tahun, voucher minimal Rp100.000) agar pemula paham *Boundary Value Analysis* & *Equivalence Partitioning* lewat praktik langsung, bukan hafalan!
4. **Evaluator Kualitas Bug Report (Terinspirasi NotQuality):**
   - Saat melapor bug, user berlatih memilih **Severity vs Priority**, menuliskan **Steps to Reproduce**, **Expected vs Actual**, lalu mendapat skor + contoh *Bug Report* standar industri.
5. **Automation Obstacle Lab Modern (Terinspirasi UI Testing Playground & Herokuapp):**
   - Tantangan elemen sulit (Dynamic ID, AJAX Delay, Overlapped Element, Shadow DOM, Iframe, Flaky Button) dengan UI modern + contoh snippet locator Playwright/Cypress.
