import type { Lang } from "@/context/LanguageContext";

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonSection {
  heading: string;
  body: string;
  bullets?: string[];
  callout?: {
    label: string;
    text: string;
  };
}

export interface Lesson {
  slug: string;
  chapterNumber: string;
  rpgTitle: string;
  qaTitle: string;
  duration: string;
  xpReward: number;
  levelTag: string;
  summary: string;
  relatedLab?: {
    label: string;
    href: string;
  };
  sections: LessonSection[];
  quiz: QuizQuestion[];
}

export const LESSONS: Lesson[] = [
  {
    slug: "qa-mindset-prinsip-testing",
    chapterNumber: "Tome I",
    rpgTitle: "Sumpah Penjaga Kualitas",
    qaTitle: "QA Mindset & 7 Prinsip Testing (ISTQB 4.0)",
    duration: "5 menit",
    xpReward: 100,
    levelTag: "Pemula",
    summary:
      "Pahami peran nyata QA Engineer, bedanya testing vs debugging, dan 7 prinsip dasar software testing standar ISTQB.",
    relatedLab: {
      label: "Praktik di Bounty Arena (Bug Hunt)",
      href: "/bug-hunt",
    },
    sections: [
      {
        heading: "Apa Sebenarnya Tugas QA Engineer?",
        body: "QA (Quality Assurance) bukan sekadar 'tukang klik cari kesalahan' di akhir proyek. QA berperan mencegah cacat (defect prevention) sejak tahap requirement, memastikan produk sesuai kebutuhan pengguna, dan menjaga kestabilan fitur setiap kali ada update kode.",
        bullets: [
          "Testing dilakukan oleh QA untuk menemukan kegagalan (failure) dan ketidaksesuaian dengan spesifikasi.",
          "Debugging dilakukan oleh Developer untuk melacak akar masalah di kode dan memperbaikinya.",
          "Quality adalah tanggung jawab seluruh tim (Whole-Team Approach), bukan QA sendirian.",
        ],
      },
      {
        heading: "7 Prinsip Dasar Software Testing (ISTQB)",
        body: "Standar internasional ISTQB CTFL 4.0 merangkum tujuh hukum penting yang wajib dipahami setiap tester:",
        bullets: [
          "1. Testing menunjukkan adanya defect, bukan membuktikan aplikasi 100% bebas bug.",
          "2. Exhaustive testing (menguji semua kombinasi input) itu mustahil, sehingga kita butuh teknik desain tes dan prioritas risiko.",
          "3. Early testing (Shift-Left) menghemat biaya dan waktu jauh lebih besar daripada memperbaiki bug di produksi.",
          "4. Defect clustering: sebagian besar bug biasanya menumpuk di segelintir modul yang kompleks.",
          "5. Pesticide paradox: menjalankan test case yang sama terus-menerus lama-lama tidak akan menemukan bug baru.",
          "6. Testing bersifat context-dependent (cara uji aplikasi perbankan berbeda dengan game atau e-commerce).",
          "7. Absence-of-errors fallacy: software bebas bug tetap gagal jika tidak memenuhi kebutuhan bisnis pengguna.",
        ],
        callout: {
          label: "Tips Wawancara QA",
          text: "Pertanyaan tentang '7 Testing Principles' dan 'Pesticide Paradox' adalah salah satu pertanyaan paling sering keluar di interview QA pemula!",
        },
      },
    ],
    quiz: [
      {
        id: "q1",
        question: "Apa arti dari prinsip 'Pesticide Paradox' dalam software testing?",
        options: [
          "Bug selalu menyebar merata ke semua halaman aplikasi.",
          "Jika test case yang sama diulang terus tanpa pembaruan, lama-lama tidak efektif menemukan bug baru.",
          "Semua bug harus diperbaiki sebelum rilis tanpa terkecuali.",
          "Testing hanya boleh dilakukan setelah semua kode selesai ditulis.",
        ],
        correctIndex: 1,
        explanation:
          "Seperti hama yang kebal pestisida, menjalankan skenario uji yang itu-itu saja tidak akan menangkap defect baru sehingga test case perlu rutin direview dan diperkaya.",
      },
      {
        id: "q2",
        question: "Manakah perbedaan yang paling tepat antara Testing dan Debugging?",
        options: [
          "Testing memperbaiki kode, sedangkan debugging mencari bug.",
          "Testing hanya dilakukan otomatis, debugging dilakukan manual.",
          "Testing mendeteksi kegagalan/defect, sedangkan debugging menganalisis dan memperbaiki penyebab di kode.",
          "Keduanya adalah istilah yang persis sama.",
        ],
        correctIndex: 2,
        explanation:
          "QA menjalankan testing untuk mengidentifikasi defect dan menyusun laporan, lalu developer melakukan debugging untuk memperbaiki root cause-nya.",
      },
    ],
  },
  {
    slug: "sdlc-stlc-jenis-testing",
    chapterNumber: "Tome II",
    rpgTitle: "Peta Siklus Pengujian",
    qaTitle: "SDLC, STLC, & Jenis-Jenis Testing",
    duration: "6 menit",
    xpReward: 100,
    levelTag: "Pemula",
    summary:
      "Kenali kapan QA mulai bekerja dalam siklus Agile/Scrum serta perbedaan Smoke, Sanity, Regression, dan Exploratory Testing.",
    relatedLab: {
      label: "Bandingkan Sprint 1 vs Sprint 2 di Bug Hunt",
      href: "/bug-hunt/mini-ecommerce",
    },
    sections: [
      {
        heading: "Tahapan STLC (Software Testing Life Cycle)",
        body: "Di dalam SDLC (seperti Agile Scrum), QA memiliki siklus kerja terstruktur yang disebut STLC:",
        bullets: [
          "Requirement Analysis: QA membaca PRD/User Story dan menanyakan skenario edge case sejak awal.",
          "Test Planning: Menentukan ruang lingkup, risiko, jadwal, dan tools pengujian.",
          "Test Case Development: Menyusun Test Scenario, Test Case, dan menyiapkan Test Data.",
          "Test Environment Setup: Memastikan server staging, akun uji, dan database siap.",
          "Test Execution & Bug Reporting: Menjalankan skenario uji dan melaporkan defect yang ditemukan.",
          "Test Closure: Membuat ringkasan hasil pengujian (Test Summary Report) sebelum rilis.",
        ],
      },
      {
        heading: "Jenis Testing Wajib Hafal di Dunia Kerja",
        body: "Saat tim merilis fitur baru di tiap sprint, istilah berikut akan kamu temui hampir setiap hari:",
        bullets: [
          "Smoke Testing: Pengecekan cepat dan dangkal pada fitur-fitur paling kritis untuk memastikan build cukup stabil untuk diuji lebih lanjut.",
          "Sanity Testing: Pengecekan terfokus pada satu fitur atau perbaikan bug tertentu setelah ada perubahan kecil.",
          "Regression Testing: Menguji ulang fitur-fitur lama agar yakin update baru tidak merusak hal yang sebelumnya berjalan normal.",
          "Exploratory Testing: Pengujian kreatif tanpa skrip kaku menggunakan intuisi dan pengalaman QA untuk mencari celah tak terduga.",
          "Positive vs Negative Testing: Positive menguji alur valid sesuai harapan; Negative sengaja memasukkan input salah/ekstrem untuk menguji ketahanan validasi.",
        ],
        callout: {
          label: "Praktik di TestCraft",
          text: "Di Bounty Board (Bug Hunting Arena), kamu bisa membandingkan Sprint 1 (Clean) dan Sprint 2 (Buggy) sebagai simulasi nyata Regression Testing.",
        },
      },
    ],
    quiz: [
      {
        id: "q1",
        question:
          "Developer baru saja mengubah logika kode voucher, dan kamu menguji ulang fitur keranjang serta checkout yang sebelumnya berjalan normal. Pengujian apa yang sedang kamu lakukan?",
        options: ["Unit Testing", "Regression Testing", "Load Testing", "Alpha Testing"],
        correctIndex: 1,
        explanation:
          "Regression Testing memastikan perubahan kode baru tidak memicu kerusakan (regresi) pada fitur yang sebelumnya sudah berjalan baik.",
      },
      {
        id: "q2",
        question: "Apa tujuan utama dari Smoke Testing saat build baru di-deploy ke staging?",
        options: [
          "Menguji 100% seluruh skenario edge case aplikasi.",
          "Mengukur beban 10.000 pengguna bersamaan.",
          "Memverifikasi cepat apakah fungsi inti aplikasi berjalan dan build layak diuji lebih lanjut.",
          "Menulis dokumentasi API Swagger.",
        ],
        correctIndex: 2,
        explanation:
          "Smoke Testing adalah 'build verification test' singkat untuk memastikan fungsi utama tidak langsung rusak sebelum masuk pengujian mendalam.",
      },
    ],
  },
  {
    slug: "teknik-test-design-ep-bva",
    chapterNumber: "Tome III",
    rpgTitle: "Seni Racikan Data Uji",
    qaTitle: "Teknik Test Design: EP, BVA, & Decision Table",
    duration: "7 menit",
    xpReward: 120,
    levelTag: "Menengah",
    summary:
      "Pelajari teknik Black-Box Testing berbobot terbesar di ujian ISTQB (27.5%) agar test case-mu ringkas namun tajam menangkap bug.",
    relatedLab: {
      label: "Praktik Langsung di Alchemy Forge (BVA & EP)",
      href: "/test-design",
    },
    sections: [
      {
        heading: "1. Equivalence Partitioning (EP)",
        body: "Daripada menguji 100 angka satu per satu, EP mengelompokkan data input ke dalam partisi yang diperlakukan sama oleh sistem. Cukup ambil 1 nilai perwakilan dari tiap partisi valid dan tidak valid.",
        bullets: [
          "Contoh aturan: Umur pendaftar minimal 18 dan maksimal 60 tahun.",
          "Partisi Invalid Bawah (< 18): cukup wakili dengan 1 angka, misal 12.",
          "Partisi Valid (18 – 60): cukup wakili dengan 1 angka di tengah, misal 30.",
          "Partisi Invalid Atas (> 60): cukup wakili dengan 1 angka, misal 75.",
        ],
      },
      {
        heading: "2. Boundary Value Analysis (BVA)",
        body: "Pengalaman industri menunjukkan bug sangat sering bersembunyi di nilai batas karena kesalahan operator kode seperti `<` tertukar dengan `<=`. BVA fokus mengetes titik batas tersebut.",
        bullets: [
          "2-Point BVA (Standar paling efisien): uji min-1, min, max, dan max+1.",
          "Untuk rentang 18–60 tahun, 4 titik wajib BVA adalah: 17, 18, 60, dan 61.",
          "Kombinasi EP + BVA memberi coverage sangat tinggi dengan jumlah test case yang hemat waktu.",
        ],
        callout: {
          label: "Aturan Emas BVA",
          text: "Setiap kali melihat angka batas di PRD (umur, nominal promo, panjang password, batas upload MB), langsung siapkan input min-1, min, max, dan max+1!",
        },
      },
      {
        heading: "3. Decision Table & State Transition",
        body: "Jika fitur punya beberapa syarat yang saling berinteraksi (misal: Member VIP + Belanja > Rp200rb = Gratis Ongkir), gunakan Decision Table untuk memetakan setiap kombinasi kondisi. Untuk alur status pesanan (Pending → Paid → Shipped → Cancelled), gunakan State Transition untuk memastikan transisi terlarang (misal Cancelled → Shipped) ditolak sistem.",
      },
    ],
    quiz: [
      {
        id: "q1",
        question:
          "Aturan sistem menyatakan panjang password harus antara 8 hingga 20 karakter (inklusif). Manakah set uji 2-Point BVA yang paling tepat?",
        options: ["8, 10, 15, 20", "7, 8, 20, 21", "0, 8, 20, 100", "6, 9, 19, 22"],
        correctIndex: 1,
        explanation:
          "2-Point BVA menguji tepat di luar dan tepat di dalam setiap batas: min-1 (7), min (8), max (20), dan max+1 (21).",
      },
      {
        id: "q2",
        question: "Mengapa Boundary Value Analysis sangat efektif menemukan bug logika?",
        options: [
          "Karena developer sering salah menuliskan operator perbandingan seperti < versus <= di batas nilai.",
          "Karena BVA hanya menguji nilai valid saja.",
          "Karena BVA menggantikan kebutuhan akan spesifikasi produk.",
          "Karena BVA otomatis menjalankan Playwright di server.",
        ],
        correctIndex: 0,
        explanation:
          "Kesalahan off-by-one (< vs <= atau > vs >=) terjadi tepat di angka batas, sehingga pengujian titik batas langsung menangkap cacat tersebut.",
      },
    ],
  },
  {
    slug: "defect-lifecycle-bug-reporting",
    chapterNumber: "Tome IV",
    rpgTitle: "Kitab Pelaporan Anomali",
    qaTitle: "Defect Lifecycle, Bug Report, & Severity vs Priority",
    duration: "6 menit",
    xpReward: 120,
    levelTag: "Menengah",
    summary:
      "Kuasai seni menulis laporan bug yang dicintai developer dan pahami perbedaan krusial antara Severity dan Priority.",
    relatedLab: {
      label: "Latihan Lapor Bug di Bounty Arena",
      href: "/bug-hunt/form-registrasi",
    },
    sections: [
      {
        heading: "Anatomi Bug Report Profesional",
        body: "Bug report yang buruk ('Tombol checkout error nih') membuang waktu tim. Laporan yang profesional membuat developer bisa langsung mereproduksi bug dalam hitungan detik:",
        bullets: [
          "Judul Spesifik: [Modul] Masalah + Kondisi (misal: [Cart] Total bayar menjadi negatif saat voucher melebihi subtotal).",
          "Environment & Precondition: Browser, OS, akun/data awal sebelum langkah dimulai.",
          "Steps to Reproduce: Langkah bernomor 1, 2, 3 yang runtut dan deterministik.",
          "Expected Result: Perilaku seharusnya berdasarkan Spec/PRD.",
          "Actual Result: Perilaku nyata yang terjadi + bukti screenshot/log.",
        ],
      },
      {
        heading: "Severity vs Priority: Jangan Sampai Tertukar",
        body: "Banyak pemula menganggap keduanya sama, padahal artinya berbeda jelas:",
        bullets: [
          "Severity (Keparahan Teknis/Bisnis): Seberapa besar kerusakan yang ditimbulkan bug pada sistem (Critical, Major, Minor, Trivial).",
          "Priority (Urgensi Penjadwalan): Seberapa cepat bug tersebut harus segera diperbaiki oleh tim (P1 Urgent, P2 High, P3 Medium, P4 Low).",
          "Contoh High Severity + Low Priority: Aplikasi crash jika user menekan tombol cetak di browser kuno yang hanya dipakai 0.1% pengguna.",
          "Contoh Low Severity + High Priority: Salah ketik nama perusahaan pada logo halaman utama tepat 1 jam sebelum peluncuran publik.",
        ],
      },
    ],
    quiz: [
      {
        id: "q1",
        question:
          "Terdapat typo mencolok pada nama brand di banner utama landing page sehari sebelum kampanye peluncuran besar, meski semua tombol tetap berfungsi normal. Bagaimana klasifikasinya?",
        options: [
          "High Severity, Low Priority",
          "Low Severity, High Priority",
          "Critical Severity, Low Priority",
          "Tidak perlu dilaporkan karena bukan crash",
        ],
        correctIndex: 1,
        explanation:
          "Secara teknis fungsionalitas tidak rusak (Low Severity), tetapi berdampak langsung pada citra bisnis menjelang rilis sehingga harus segera diperbaiki (High Priority).",
      },
      {
        id: "q2",
        question:
          "Apa elemen terpenting dalam Bug Report agar developer tidak membalas dengan status 'Cannot Reproduce'?",
        options: [
          "Opini pribadi QA tentang kualitas kode developer.",
          "Precondition, data uji spesifik, dan Steps to Reproduce yang runtut + Expected vs Actual Result.",
          "Hanya menuliskan judul singkat tanpa langkah.",
          "Menandai semua bug sebagai Critical agar cepat dilihat.",
        ],
        correctIndex: 1,
        explanation:
          "Steps to Reproduce yang jelas beserta data uji spesifik dan precondition memungkinkan developer mengulang error secara persis.",
      },
    ],
  },
  {
    slug: "dasar-api-dan-automation",
    chapterNumber: "Tome V",
    rpgTitle: "Gerbang Relay & Otomatisasi",
    qaTitle: "Dasar API Testing & Web Automation (Playwright)",
    duration: "7 menit",
    xpReward: 130,
    levelTag: "Lanjutan",
    summary:
      "Pahami cara menguji REST API (HTTP Method, Status Code, Auth) dan strategi locator tangguh agar script automation tidak flaky.",
    relatedLab: {
      label: "Coba API Sandbox & Automation Lab",
      href: "/api-lab",
    },
    sections: [
      {
        heading: "Inti API Testing (REST)",
        body: "UI bisa terlihat baik-baik saja sementara backend menyimpan data salah. Di sinilah API Testing berperan cepat dan stabil:",
        bullets: [
          "HTTP Methods: GET (ambil data), POST (buat baru), PUT/PATCH (ubah data), DELETE (hapus data).",
          "Status Codes kunci: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 422 Unprocessable Entity, 500 Internal Server Error.",
          "Yang wajib di-assert QA: Status code, struktur & tipe data JSON response, pesan error validasi, dan proteksi autentikasi (Bearer Token).",
        ],
      },
      {
        heading: "Strategi Locator & Anti-Flaky di Automation",
        body: "Penyebab utama script Selenium/Cypress/Playwright gagal acak (flaky) adalah locator rapuh dan hard sleep (`waitForTimeout`).",
        bullets: [
          "Prioritaskan locator semantik: getByRole(), getByLabel(), lalu data-testid.",
          "Hindari mengandalkan ID dinamis yang berubah tiap reload atau XPath absolut panjang.",
          "Gunakan Explicit Wait / auto-retrying assertions (seperti expect(locator).toBeVisible()) alih-alih sleep statis.",
          "Terapkan Page Object Model (POM) untuk memisahkan definisi locator dari skenario tes agar mudah dirawat.",
        ],
        callout: {
          label: "Siap Praktik Nyata!",
          text: "Kamu bisa langsung menembak endpoint asli di Arcane Relay (/api-lab) dan menguji komponen sulit (Shadow DOM, Iframe, Flaky Button) di Golem Foundry (/automation-lab).",
        },
      },
    ],
    quiz: [
      {
        id: "q1",
        question:
          "Sebuah endpoint POST /api/sandbox/books membutuhkan Authorization Bearer Token, namun kamu mengirim request tanpa header Authorization. Status code apa yang idealnya dikembalikan server?",
        options: ["200 OK", "201 Created", "401 Unauthorized", "404 Not Found"],
        correctIndex: 2,
        explanation:
          "401 Unauthorized menandakan kredensial/token autentikasi tidak ada atau tidak valid.",
      },
      {
        id: "q2",
        question: "Manakah strategi locator Playwright yang paling direkomendasikan dan tahan perubahan CSS?",
        options: [
          "/html/body/div[2]/main/div[4]/button[1]",
          "page.getByRole('button', { name: 'Checkout' }) atau data-testid",
          "page.locator('.bg-blue-600.px-4.py-2')",
          "Menggunakan koordinat klik (x: 420, y: 310)",
        ],
        correctIndex: 1,
        explanation:
          "Locator berbasis ARIA role/label atau atribut khusus data-testid tetap stabil meski layout atau class CSS berubah.",
      },
    ],
  },
];

export const LESSONS_EN: Lesson[] = [
  {
    slug: "qa-mindset-prinsip-testing",
    chapterNumber: "Tome I",
    rpgTitle: "Oath of the Quality Guardian",
    qaTitle: "QA Mindset & 7 Testing Principles (ISTQB 4.0)",
    duration: "5 min",
    xpReward: 100,
    levelTag: "Beginner",
    summary:
      "Understand the real role of a QA Engineer, testing vs. debugging, and the 7 foundational ISTQB software testing principles.",
    relatedLab: {
      label: "Practice in Bounty Arena (Bug Hunt)",
      href: "/bug-hunt",
    },
    sections: [
      {
        heading: "What Does a QA Engineer Actually Do?",
        body: "QA (Quality Assurance) is not just 'clicking around at the end of a sprint'. QA prevents defects starting from requirements, ensures software matches user needs, and protects stability across every release.",
        bullets: [
          "Testing is executed by QA to uncover failures and mismatches against specifications.",
          "Debugging is performed by Developers to locate the root cause in code and fix it.",
          "Quality is a Whole-Team responsibility, not QA's burden alone.",
        ],
      },
      {
        heading: "The 7 Principles of Software Testing (ISTQB)",
        body: "The international ISTQB CTFL 4.0 syllabus summarizes seven essential laws every tester must master:",
        bullets: [
          "1. Testing shows the presence of defects, not their absence.",
          "2. Exhaustive testing is impossible, so we rely on test design techniques and risk prioritization.",
          "3. Early testing (Shift-Left) saves vastly more time and cost than fixing bugs in production.",
          "4. Defects cluster together: a small number of complex modules usually contain most defects.",
          "5. Pesticide paradox: repeating the exact same test cases eventually stops finding new bugs.",
          "6. Testing is context-dependent (testing a banking app differs from a game or e-commerce store).",
          "7. Absence-of-errors fallacy: bug-free software still fails if it doesn't solve the user's real needs.",
        ],
        callout: {
          label: "QA Interview Tip",
          text: "The '7 Testing Principles' and 'Pesticide Paradox' are among the most frequently asked questions in junior QA interviews!",
        },
      },
    ],
    quiz: [
      {
        id: "q1",
        question: "What does the 'Pesticide Paradox' mean in software testing?",
        options: [
          "Bugs always spread evenly across every page of an application.",
          "Running the exact same test cases repeatedly without updates becomes ineffective at finding new defects.",
          "Every single bug must be fixed before release without exception.",
          "Testing should only start after all production code is written.",
        ],
        correctIndex: 1,
        explanation:
          "Just as pests build resistance to pesticides, repeating unchanged test suites stops catching new defects unless test cases are regularly reviewed and refreshed.",
      },
      {
        id: "q2",
        question: "What is the most accurate difference between Testing and Debugging?",
        options: [
          "Testing fixes code while debugging finds bugs.",
          "Testing is always automated while debugging is always manual.",
          "Testing detects failures/defects, while debugging analyzes and fixes the underlying root cause in code.",
          "Both terms mean the exact same thing.",
        ],
        correctIndex: 2,
        explanation:
          "QA executes testing to detect and report defects; developers then perform debugging to trace and resolve the root cause.",
      },
    ],
  },
  {
    slug: "sdlc-stlc-jenis-testing",
    chapterNumber: "Tome II",
    rpgTitle: "Map of the Testing Cycle",
    qaTitle: "SDLC, STLC, & Core Testing Types",
    duration: "6 min",
    xpReward: 100,
    levelTag: "Beginner",
    summary:
      "Learn where QA fits inside Agile/Scrum cycles and distinguish Smoke, Sanity, Regression, and Exploratory Testing.",
    relatedLab: {
      label: "Compare Sprint 1 vs Sprint 2 in Bug Hunt",
      href: "/bug-hunt/mini-ecommerce",
    },
    sections: [
      {
        heading: "STLC (Software Testing Life Cycle) Phases",
        body: "Inside Agile/Scrum SDLC, QA follows a structured workflow called the STLC:",
        bullets: [
          "Requirement Analysis: Review PRDs/User Stories and ask about edge cases early.",
          "Test Planning: Define scope, risks, schedule, and tooling strategy.",
          "Test Case Development: Author Test Scenarios, Test Cases, and Test Data.",
          "Test Environment Setup: Prepare staging servers, test accounts, and seed data.",
          "Test Execution & Bug Reporting: Run tests and log structured defects.",
          "Test Closure: Deliver a Test Summary Report before release sign-off.",
        ],
      },
      {
        heading: "Must-Know Testing Types on the Job",
        body: "During sprint releases, you will use these terms almost every day:",
        bullets: [
          "Smoke Testing: Quick, broad check of critical flows to confirm a build is stable enough for deeper testing.",
          "Sanity Testing: Narrow, focused verification of a specific feature or bug fix after a minor change.",
          "Regression Testing: Re-testing existing features to ensure new changes didn't break previously working functionality.",
          "Exploratory Testing: Creative, unscripted investigation guided by QA intuition to uncover unexpected flaws.",
          "Positive vs. Negative Testing: Positive verifies expected valid flows; Negative deliberately sends invalid/extreme inputs to test resilience.",
        ],
        callout: {
          label: "Hands-On in TestCraft",
          text: "In the Bounty Board (Bug Hunting Arena), switching between Sprint 1 (Clean) and Sprint 2 (Buggy) simulates real-world Regression Testing!",
        },
      },
    ],
    quiz: [
      {
        id: "q1",
        question:
          "A developer refactored promo code logic, and you re-test the cart and checkout flows that previously worked fine. Which testing type are you performing?",
        options: ["Unit Testing", "Regression Testing", "Load Testing", "Alpha Testing"],
        correctIndex: 1,
        explanation:
          "Regression Testing confirms that new code changes did not break existing features that already worked.",
      },
      {
        id: "q2",
        question: "What is the primary goal of Smoke Testing when a new build hits staging?",
        options: [
          "Exhaustively test 100% of edge cases.",
          "Benchmark 10,000 concurrent users.",
          "Quickly verify core functionality works and the build is stable enough for full testing.",
          "Generate Swagger API documentation.",
        ],
        correctIndex: 2,
        explanation:
          "Smoke Testing acts as a fast build verification check before investing time in detailed testing.",
      },
    ],
  },
  {
    slug: "teknik-test-design-ep-bva",
    chapterNumber: "Tome III",
    rpgTitle: "Art of Test Data Alchemy",
    qaTitle: "Test Design Techniques: EP, BVA, & Decision Tables",
    duration: "7 min",
    xpReward: 120,
    levelTag: "Intermediate",
    summary:
      "Master the highest-weighted ISTQB Black-Box techniques (27.5% of exam) to write lean yet powerful test cases.",
    relatedLab: {
      label: "Practice Live in Alchemy Forge (BVA & EP)",
      href: "/test-design",
    },
    sections: [
      {
        heading: "1. Equivalence Partitioning (EP)",
        body: "Instead of testing 100 numbers individually, EP groups inputs into partitions treated identically by the system. Pick 1 representative from each valid and invalid partition.",
        bullets: [
          "Example rule: Registration age must be between 18 and 60 (inclusive).",
          "Lower Invalid Partition (< 18): pick 1 value, e.g., 12.",
          "Valid Partition (18 – 60): pick 1 middle value, e.g., 30.",
          "Upper Invalid Partition (> 60): pick 1 value, e.g., 75.",
        ],
      },
      {
        heading: "2. Boundary Value Analysis (BVA)",
        body: "Defects frequently hide at range edges because developers confuse operators like `<` versus `<=`. BVA targets those exact edge values.",
        bullets: [
          "2-Point BVA (most efficient standard): test min-1, min, max, and max+1.",
          "For range 18–60, the 4 critical BVA points are: 17, 18, 60, and 61.",
          "Combining EP + BVA achieves high defect detection with minimal test cases.",
        ],
        callout: {
          label: "Golden Rule of BVA",
          text: "Whenever you spot numeric limits in a PRD (age, promo min/max, password length, file size MB), immediately prepare min-1, min, max, and max+1!",
        },
      },
      {
        heading: "3. Decision Tables & State Transitions",
        body: "When multiple business rules interact (e.g., VIP Member + Cart > 200k = Free Shipping), use a Decision Table to cover every combination. For status workflows (Pending → Paid → Shipped → Cancelled), use State Transition testing to confirm forbidden jumps (like Cancelled → Shipped) are rejected.",
      },
    ],
    quiz: [
      {
        id: "q1",
        question:
          "System rules require password length between 8 and 20 characters (inclusive). Which set represents exact 2-Point BVA?",
        options: ["8, 10, 15, 20", "7, 8, 20, 21", "0, 8, 20, 100", "6, 9, 19, 22"],
        correctIndex: 1,
        explanation:
          "2-Point BVA tests just outside and right on each boundary: min-1 (7), min (8), max (20), and max+1 (21).",
      },
      {
        id: "q2",
        question: "Why is Boundary Value Analysis so effective at catching logic bugs?",
        options: [
          "Developers frequently make off-by-one mistakes like using < instead of <= at numeric limits.",
          "BVA only tests valid values.",
          "BVA replaces the need for product specifications.",
          "BVA automatically runs Playwright scripts.",
        ],
        correctIndex: 0,
        explanation:
          "Off-by-one operator errors (< vs <= or > vs >=) manifest directly on boundary numbers.",
      },
    ],
  },
  {
    slug: "defect-lifecycle-bug-reporting",
    chapterNumber: "Tome IV",
    rpgTitle: "Codex of Anomaly Reporting",
    qaTitle: "Defect Lifecycle, Bug Reports, & Severity vs Priority",
    duration: "6 min",
    xpReward: 120,
    levelTag: "Intermediate",
    summary:
      "Write clear bug reports developers love and master the real distinction between Severity and Priority.",
    relatedLab: {
      label: "Practice Bug Reporting in Bounty Arena",
      href: "/bug-hunt/form-registrasi",
    },
    sections: [
      {
        heading: "Anatomy of a Senior-Grade Bug Report",
        body: "Vague reports ('Checkout button is broken') waste team time. A great report lets developers reproduce the issue in seconds:",
        bullets: [
          "Specific Title: [Module] Issue + Condition (e.g., [Cart] Total becomes negative when voucher exceeds subtotal).",
          "Environment & Precondition: Browser, OS, build version, and initial test data.",
          "Steps to Reproduce: Deterministic numbered steps 1, 2, 3.",
          "Expected Result: Intended behavior per the Spec/PRD.",
          "Actual Result: Observed behavior + screenshot/console/network evidence.",
        ],
      },
      {
        heading: "Severity vs. Priority: Never Mix Them Up",
        body: "Beginners often equate both terms, yet they measure completely different dimensions:",
        bullets: [
          "Severity (Technical/Business Impact): How badly the bug breaks the system (Critical, Major, Minor, Trivial).",
          "Priority (Fix Urgency): How soon the team should schedule the fix (P1 Urgent, P2 High, P3 Medium, P4 Low).",
          "High Severity + Low Priority: App crashes when clicking print in a legacy browser used by 0.1% of users.",
          "Low Severity + High Priority: Embarrassing typo in the company logo on the homepage 1 hour before launch.",
        ],
      },
    ],
    quiz: [
      {
        id: "q1",
        question:
          "There is a glaring typo in the brand name on the main hero banner one day before a major launch campaign, though all buttons work normally. How should it be triaged?",
        options: [
          "High Severity, Low Priority",
          "Low Severity, High Priority",
          "Critical Severity, Low Priority",
          "Do not report because nothing crashed",
        ],
        correctIndex: 1,
        explanation:
          "Technically no core function is broken (Low Severity), yet brand reputation before launch makes fixing it urgent (High Priority).",
      },
      {
        id: "q2",
        question:
          "Which elements best prevent developers from closing your ticket as 'Cannot Reproduce'?",
        options: [
          "Personal opinions about code quality.",
          "Clear Preconditions, exact test data, numbered Steps to Reproduce, and Expected vs. Actual Results.",
          "A brief one-word title without steps.",
          "Marking every bug Critical so it gets noticed.",
        ],
        correctIndex: 1,
        explanation:
          "Exact preconditions, input data, and deterministic steps allow anyone to replicate the defect reliably.",
      },
    ],
  },
  {
    slug: "dasar-api-dan-automation",
    chapterNumber: "Tome V",
    rpgTitle: "Gates of Relay & Automation",
    qaTitle: "API Testing & Resilient Web Automation (Playwright)",
    duration: "7 min",
    xpReward: 130,
    levelTag: "Advanced",
    summary:
      "Learn REST API testing essentials (HTTP Methods, Status Codes, Bearer Auth) and anti-flaky Playwright locator strategies.",
    relatedLab: {
      label: "Try API Sandbox & Automation Lab",
      href: "/api-lab",
    },
    sections: [
      {
        heading: "REST API Testing Essentials",
        body: "A UI can look fine while the backend stores corrupted data. API testing validates those contracts fast and reliably:",
        bullets: [
          "HTTP Methods: GET (read), POST (create), PUT/PATCH (update), DELETE (remove).",
          "Key Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 422 Unprocessable Entity, 500 Internal Server Error.",
          "Always assert: HTTP status code, JSON schema/types, validation error messages, and authentication enforcement (Bearer Token).",
        ],
      },
      {
        heading: "Resilient Locators & Anti-Flaky Automation",
        body: "Fragile locators and hard sleeps (`waitForTimeout`) are the #1 cause of flaky Selenium/Cypress/Playwright suites.",
        bullets: [
          "Prefer user-facing locators first: getByRole(), getByLabel(), then data-testid.",
          "Avoid dynamic auto-generated IDs or brittle absolute XPaths.",
          "Use Explicit Waits / auto-retrying assertions (like expect(locator).toBeVisible()) instead of fixed sleeps.",
          "Apply the Page Object Model (POM) to keep selectors cleanly separated from test logic.",
        ],
        callout: {
          label: "Ready for Live Practice!",
          text: "Send real HTTP requests in Arcane Relay (/api-lab) and conquer tricky DOM obstacles (Shadow DOM, Iframe, Flaky Button) in Golem Foundry (/automation-lab).",
        },
      },
    ],
    quiz: [
      {
        id: "q1",
        question:
          "Endpoint POST /api/sandbox/books requires an Authorization Bearer Token, but you send a request without the Authorization header. What status code should the server return?",
        options: ["200 OK", "201 Created", "401 Unauthorized", "404 Not Found"],
        correctIndex: 2,
        explanation:
          "401 Unauthorized indicates missing or invalid authentication credentials.",
      },
      {
        id: "q2",
        question: "Which Playwright locator strategy is most resilient to CSS and layout refactors?",
        options: [
          "/html/body/div[2]/main/div[4]/button[1]",
          "page.getByRole('button', { name: 'Checkout' }) or data-testid",
          "page.locator('.bg-blue-600.px-4.py-2')",
          "Hardcoded screen coordinates (x: 420, y: 310)",
        ],
        correctIndex: 1,
        explanation:
          "Semantic ARIA role/label locators and explicit data-testid attributes stay stable even when styling or DOM wrappers change.",
      },
    ],
  },
];

export function getLessons(lang: Lang): Lesson[] {
  return lang === "en" ? LESSONS_EN : LESSONS;
}

export function getLessonBySlug(slug: string, lang: Lang = "id"): Lesson | undefined {
  return getLessons(lang).find((l) => l.slug === slug);
}
