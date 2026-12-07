export interface LevelInfo {
  level: number;
  rankName: string;
  minXp: number;
  nextXp: number;
  coinRewardOnReach: number;
}

export const LEVEL_TABLE: LevelInfo[] = [
  { level: 1, rankName: "Novice Scribe", minXp: 0, nextXp: 150, coinRewardOnReach: 0 },
  { level: 2, rankName: "Apprentice Tester", minXp: 150, nextXp: 350, coinRewardOnReach: 100 },
  { level: 3, rankName: "Bug Seeker", minXp: 350, nextXp: 650, coinRewardOnReach: 150 },
  { level: 4, rankName: "Boundary Alchemist", minXp: 650, nextXp: 1050, coinRewardOnReach: 200 },
  { level: 5, rankName: "QA Ranger", minXp: 1050, nextXp: 1550, coinRewardOnReach: 250 },
  { level: 6, rankName: "Master Craftsman", minXp: 1550, nextXp: 2200, coinRewardOnReach: 300 },
  { level: 7, rankName: "Archmage of Quality", minXp: 2200, nextXp: 3000, coinRewardOnReach: 400 },
];

export function getLevelFromXp(xp: number): LevelInfo {
  let current = LEVEL_TABLE[0];
  for (const lvl of LEVEL_TABLE) {
    if (xp >= lvl.minXp) {
      current = lvl;
    }
  }
  return current;
}

export function getLevelProgressPercent(xp: number): number {
  const current = getLevelFromXp(xp);
  const span = Math.max(1, current.nextXp - current.minXp);
  const gained = Math.max(0, xp - current.minXp);
  return Math.min(100, Math.round((gained / span) * 100));
}

export interface GuildTitle {
  id: string;
  name: string;
  subtitle: string;
  cost: number;
  minLevel: number;
  accent: "gold" | "arcane" | "crimson" | "sapphire" | "emerald";
}

export const GUILD_TITLES: GuildTitle[] = [
  {
    id: "apprentice_tester",
    name: "Apprentice Tester",
    subtitle: "Gelar bawaan anggota baru Guild TestCraft.",
    cost: 0,
    minLevel: 1,
    accent: "gold",
  },
  {
    id: "keeper_of_spec",
    name: "Keeper of the Spec",
    subtitle: "Selalu memverifikasi fitur berdasar Acceptance Criteria, bukan asumsi.",
    cost: 80,
    minLevel: 2,
    accent: "sapphire",
  },
  {
    id: "boundary_alchemist",
    name: "Boundary Alchemist",
    subtitle: "Ahli menemukan celah di titik batas min-1, min, max, dan max+1.",
    cost: 120,
    minLevel: 2,
    accent: "arcane",
  },
  {
    id: "crimson_bug_slayer",
    name: "Bug Slayer",
    subtitle: "Pemburu bug teliti dengan laporan Steps to Reproduce yang tajam.",
    cost: 150,
    minLevel: 3,
    accent: "crimson",
  },
  {
    id: "flaky_tamer",
    name: "Flaky Test Tamer",
    subtitle: "Menguasai Explicit Wait dan locator tahan banting di Automation Lab.",
    cost: 200,
    minLevel: 4,
    accent: "emerald",
  },
  {
    id: "archmage_of_quality",
    name: "Archmage of Quality",
    subtitle: "Gelar tertinggi bagi praktisi QA Manual, API, dan Automation.",
    cost: 350,
    minLevel: 5,
    accent: "gold",
  },
];

export interface QaCheatsheet {
  id: string;
  title: string;
  category: "Manual QA" | "Test Design" | "API Testing" | "Automation";
  description: string;
  cost: number;
  filename: string;
  format: "Markdown (.md)" | "CSV (.csv)";
  previewPoints: string[];
  content: string;
}

export const QA_CHEATSHEETS: QaCheatsheet[] = [
  {
    id: "bug-report-jira-template",
    title: "Template Bug Report Standar Jira / Linear",
    category: "Manual QA",
    description:
      "Format laporan bug siap pakai agar developer langsung paham cara mereproduksi masalah tanpa bolak-balik bertanya.",
    cost: 60,
    filename: "testcraft-bug-report-template.md",
    format: "Markdown (.md)",
    previewPoints: [
      "Format judul [Modul] Masalah + Kondisi",
      "Matriks cepat Severity vs Priority",
      "Checklist Precondition, Steps, Expected vs Actual",
    ],
    content: `# Template Bug Report Standar Industri (TestCraft)

## Judul Bug
\`[Modul/Halaman] Ringkasan masalah yang terjadi saat kondisi tertentu\`
*Contoh:* \`[Cart] Total bayar menjadi negatif saat voucher melebihi subtotal\`

---

## Metadata
- **Environment:** Staging / Production / Local
- **Browser / Device:** Chrome 134 / Windows 11 (1440x900)
- **Build / Sprint:** Sprint 2 (v1.2.0)
- **Severity:** Critical / Major / Minor / Trivial
- **Priority:** P1 (Urgent) / P2 (High) / P3 (Medium) / P4 (Low)

---

## Precondition
- User sudah membuka halaman \`/cart\`
- Keranjang berisi 1 produk dengan harga Rp 450.000

## Steps to Reproduce
1. Masukkan kode promo \`HEMAT500\` pada kolom voucher.
2. Klik tombol **Terapkan Promo**.
3. Amati baris **Total Bayar** di ringkasan pesanan.

## Expected Result
Total bayar minimal adalah \`Rp 0\` (tidak boleh bernilai negatif sesuai Spec #2).

## Actual Result
Total bayar menampilkan \`Rp -50.000\` dan tombol Checkout tetap bisa diklik.

## Evidence
- Screenshot / Video rekaman
- Console Log / Network Response (jika ada error 4xx/5xx)

---

## Panduan Cepat Severity vs Priority
- **High Severity + High Priority:** Crash saat checkout, total harga salah, gagal login semua user.
- **High Severity + Low Priority:** Crash di halaman jarang dipakai / browser versi lama.
- **Low Severity + High Priority:** Typo di logo perusahaan di halaman utama sebelum rilis.
- **Low Severity + Low Priority:** Spasi ikon sedikit miring di footer halaman syarat ketentuan.
`,
  },
  {
    id: "test-case-csv-template",
    title: "Template Test Case Siap Import (CSV / Sheets)",
    category: "Manual QA",
    description:
      "File CSV berisi struktur kolom standar Test Case (Positive, Negative, Boundary) yang bisa langsung dibuka di Excel atau Google Sheets.",
    cost: 80,
    filename: "testcraft-test-case-template.csv",
    format: "CSV (.csv)",
    previewPoints: [
      "Kolom lengkap: TC ID, Scenario, Type, Precondition, Steps, Expected, Status",
      "Sudah diisi contoh Positive, Negative, dan BVA",
      "Langsung rapi dibuka di Google Sheets / Excel",
    ],
    content: `TC_ID,Module,Test_Scenario,Test_Type,Precondition,Test_Steps,Test_Data,Expected_Result,Actual_Result,Status
TC-001,Registrasi,Registrasi berhasil dengan data valid,Positive,Halaman /register terbuka,"1. Isi nama lengkap 2. Isi email valid 3. Isi password 8 karakter 4. Klik Daftar","email: budi@mail.com, pass: Rahasia1","Akun berhasil dibuat dan muncul pesan sukses",,Not Run
TC-002,Registrasi,Gagal registrasi jika format email tanpa @,Negative,Halaman /register terbuka,"1. Isi email tanpa @ 2. Isi field lain valid 3. Klik Daftar","email: budimail.com","Muncul error validasi 'Format email tidak valid' dan form tidak terkirim",,Not Run
TC-003,Registrasi,Batas minimum panjang password (min-1 = 7 karakter),Boundary,Halaman /register terbuka,"1. Isi password 7 karakter 2. Klik Daftar","pass: Abc1234","Muncul error 'Password minimal 8 karakter'",,Not Run
TC-004,Registrasi,Batas minimum panjang password (min = 8 karakter),Boundary,Halaman /register terbuka,"1. Isi password 8 karakter 2. Klik Daftar","pass: Abc12345","Password diterima dan registrasi berhasil",,Not Run
TC-005,Cart,Voucher tidak boleh membuat total menjadi negatif,Edge Case,Ada 1 barang Rp 450.000 di cart,"1. Masukkan kode HEMAT500 2. Klik Terapkan","voucher: HEMAT500","Total bayar capped di Rp 0 (tidak negatif)",,Not Run
`,
  },
  {
    id: "bva-ep-istqb-cheatsheet",
    title: "Cheatsheet Test Design ISTQB (BVA, EP, Decision Table)",
    category: "Test Design",
    description:
      "Ringkasan rumus cepat Equivalence Partitioning & Boundary Value Analysis (2-point & 3-point) untuk latihan kerja dan persiapan ISTQB CTFL 4.0.",
    cost: 100,
    filename: "testcraft-bva-ep-cheatsheet.md",
    format: "Markdown (.md)",
    previewPoints: [
      "Rumus 2-Point vs 3-Point BVA",
      "Cara membagi Valid & Invalid Equivalence Partition",
      "Contoh soal & jawaban cepat wawancara QA",
    ],
    content: `# Cheatsheet Test Design ISTQB CTFL 4.0 (TestCraft)

## 1. Equivalence Partitioning (EP)
Bagi seluruh kemungkinan input ke dalam partisi (kelompok) yang diperlakukan sama oleh sistem. Ambil **1 perwakilan** dari tiap partisi.

**Contoh Aturan:** Umur pendaftaran \`18\` s/d \`60\` tahun.
- Invalid Partition (Bawah): \`< 18\` → contoh uji: \`12\`
- Valid Partition: \`18 - 60\` → contoh uji: \`30\`
- Invalid Partition (Atas): \`> 60\` → contoh uji: \`75\`

---

## 2. Boundary Value Analysis (BVA)
Bug paling sering muncul di **titik batas** (salah operator \`<\` vs \`<=\`).

### 2-Point BVA (Standar paling efisien)
Untuk rentang \`[min, max]\`, uji 4 titik kritis:
- \`min - 1\` (Invalid)
- \`min\` (Valid)
- \`max\` (Valid)
- \`max + 1\` (Invalid)

*Contoh rentang 18–60:* uji \`17, 18, 60, 61\`.

### 3-Point BVA (Lebih ketat)
Tambahkan \`min + 1\` dan \`max - 1\`:
*Contoh rentang 18–60:* uji \`17, 18, 19, 59, 60, 61\`.

---

## 3. Checklist Tambahan Edge Case
- Kosong / whitespace (\`""\`, \`"   "\`)
- Angka \`0\` dan angka negatif (\`-1\`)
- Karakter spesial / Unicode / Emoji
- Nilai desimal pada kolom bilangan bulat (\`18.5\`)
`,
  },
  {
    id: "playwright-locator-cheatsheet",
    title: "Cheatsheet Locator & Wait Playwright (Anti-Flaky)",
    category: "Automation",
    description:
      "Panduan prioritas locator Playwright modern, cara menghindari flaky test, dan pola assertion API + UI yang bersih.",
    cost: 120,
    filename: "testcraft-playwright-cheatsheet.md",
    format: "Markdown (.md)",
    previewPoints: [
      "Urutan prioritas locator terbaik (Role -> Label -> TestId)",
      "Hindari waitForTimeout() dengan auto-retrying assertions",
      "Snippet siap pakai: Iframe, Shadow DOM, & API testing",
    ],
    content: `# Cheatsheet Playwright Modern & Anti-Flaky (TestCraft)

## 1. Urutan Prioritas Locator (Terbaik -> Hindari)
1. \`page.getByRole('button', { name: 'Checkout' })\` — Paling tangguh & memverifikasi aksesibilitas.
2. \`page.getByLabel('Email')\` — Ideal untuk form input.
3. \`page.getByPlaceholder('Masukkan kode promo')\`
4. \`page.getByTestId('promo-apply-btn')\` — Sangat stabil untuk elemen dinamis.
5. **Hindari:** XPath panjang absolut (\`/html/body/div[3]/div[2]/button\`) atau ID acak (\`#btn-938471\`).

---

## 2. Anti-Flaky Wait Pattern
❌ **Jangan lakukan:**
\`\`\`ts
await page.waitForTimeout(5000); // Hard sleep bikin test lambat & rapuh
\`\`\`

✅ **Lakukan auto-retrying assertion:**
\`\`\`ts
await expect(page.getByTestId('async-result')).toBeVisible({ timeout: 10_000 });
await expect(page.getByTestId('async-result')).toHaveText('Data Berhasil Dimuat');
\`\`\`

---

## 3. Menangani Elemen Sulit
### Shadow DOM
Playwright otomatis menembus open Shadow DOM:
\`\`\`ts
await page.locator('#shadow-host').getByRole('button', { name: 'Activate Rune' }).click();
\`\`\`

### Iframe
\`\`\`ts
const frame = page.frameLocator('iframe[title="Arcane Frame"]');
await frame.getByRole('button', { name: 'Konfirmasi' }).click();
\`\`\`

### API Testing di Playwright
\`\`\`ts
const res = await request.get('/api/sandbox/books');
expect(res.status()).toBe(200);
const body = await res.json();
expect(body.data.length).toBeGreaterThan(0);
\`\`\`
`,
  },
];
