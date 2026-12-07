import type { Lang } from "@/context/LanguageContext";

export type Severity = "Critical" | "Major" | "Minor";
export type Priority = "High" | "Medium" | "Low";

export interface PlantedBug {
  id: string;
  areaId: string;
  area: string;
  symptomOption: string;
  shortLabel: string;
  expectedSeverity: Severity;
  expectedPriority: Priority;
  rootCause: string;
  idealReport: string;
  hint1: string;
  hint2: string;
  xpReward: number;
}

export interface BugCase {
  slug: "form-registrasi" | "mini-ecommerce";
  contractNumber: string;
  rpgTitle: string;
  appTitle: string;
  fakeUrl: string;
  difficulty: "NOVICE" | "ADEPT";
  description: string;
  specs: string[];
  areas: { id: string; label: string }[];
  distractorSymptoms: { id: string; areaId: string; symptomOption: string; explanation: string }[];
  bugs: PlantedBug[];
}

export const BUG_CASES: BugCase[] = [
  {
    slug: "form-registrasi",
    contractNumber: "Kontrak #01",
    rpgTitle: "Gerbang Pendaftaran Portal",
    appTitle: "Portal Karyawan: Form Registrasi Akun",
    fakeUrl: "https://portal.testcraft.demo/register",
    difficulty: "NOVICE",
    description:
      "Uji form pendaftaran akun baru melawan 5 aturan spesifikasi (PRD). Bandingkan perilaku Sprint 1 (Clean) dan Sprint 2 (Buggy) untuk menangkap 5 bug validasi.",
    specs: [
      "Spec #1: Alamat email wajib berformat valid (mengandung karakter '@' dan domain dengan titik '.').",
      "Spec #2: Password wajib memiliki panjang minimal 8 karakter.",
      "Spec #3: Kolom Konfirmasi Password wajib sama persis dengan Password.",
      "Spec #4: Umur pendaftar minimal 18 tahun dan maksimal 60 tahun (inklusif).",
      "Spec #5: Checkbox persetujuan Syarat & Ketentuan wajib dicentang sebelum tombol Daftar berhasil memproses akun.",
    ],
    areas: [
      { id: "email", label: "Validasi Email" },
      { id: "password", label: "Keamanan Password" },
      { id: "age", label: "Batas Umur" },
      { id: "terms", label: "Syarat & Ketentuan" },
      { id: "ui", label: "Tampilan UI" },
    ],
    distractorSymptoms: [
      {
        id: "dist-hover",
        areaId: "ui",
        symptomOption: "Tombol Daftar berwarna biru tua saat hover",
        explanation:
          "Perubahan warna tombol saat hover adalah perilaku UX standar yang baik (visual feedback) dan tidak melanggar Spec apa pun.",
      },
      {
        id: "dist-age-18",
        areaId: "age",
        symptomOption: "Umur tepat 18 tahun diterima oleh sistem",
        explanation:
          "Sesuai Spec #4 ('minimal 18 tahun inklusif'), angka 18 memang harus diterima. Coba uji batas invalid seperti 17 tahun!",
      },
    ],
    bugs: [
      {
        id: "email-no-at",
        areaId: "email",
        area: "Validasi Email",
        symptomOption: "Email tanpa simbol '@' tetap lolos pendaftaran",
        shortLabel: "Email tanpa '@' tetap diterima",
        expectedSeverity: "Major",
        expectedPriority: "High",
        rootCause:
          "Developer hanya mengecek `email.length > 0` di Sprint 2 tanpa memvalidasi format regex/simbol '@' dan domain.",
        idealReport:
          "[Register] Form menerima input email tidak valid tanpa karakter '@'. Steps: Isi email 'budi123', lengkapi field lain, klik Daftar. Expected: Muncul error format email. Actual: Pendaftaran sukses.",
        hint1: "Coba lakukan Negative Testing pada kolom Email dengan format asal.",
        hint2: "Masukkan teks tanpa simbol '@' (misal 'budigmailcom') lalu klik Daftar di Sprint 2.",
        xpReward: 80,
      },
      {
        id: "password-under-8",
        areaId: "password",
        area: "Keamanan Password",
        symptomOption: "Password kurang dari 8 karakter tetap berhasil didaftarkan",
        shortLabel: "Password < 8 karakter lolos",
        expectedSeverity: "Critical",
        expectedPriority: "High",
        rootCause:
          "Pengecekan panjang minimum password (`password.length >= 8`) terhapus saat refactor Sprint 2.",
        idealReport:
          "[Register] Password di bawah 8 karakter (BVA: 7 karakter) tetap diterima sistem. Expected: Ditolak dengan pesan 'Password minimal 8 karakter'. Actual: Akun berhasil dibuat.",
        hint1: "Gunakan teknik Boundary Value Analysis pada kolom Password.",
        hint2: "Masukkan password 5 atau 7 karakter (di bawah batas minimum 8) dan submit form.",
        xpReward: 80,
      },
      {
        id: "confirm-mismatch",
        areaId: "password",
        area: "Keamanan Password",
        symptomOption: "Konfirmasi Password yang berbeda dengan Password tetap diterima",
        shortLabel: "Konfirmasi password tidak dicocokkan",
        expectedSeverity: "Critical",
        expectedPriority: "High",
        rootCause:
          "Validasi perbandingan `password === confirmPassword` tidak dijalankan pada handler submit Sprint 2.",
        idealReport:
          "[Register] Akun tetap berhasil dibuat meski Password dan Konfirmasi Password berbeda. Expected: Error 'Konfirmasi password tidak cocok'. Actual: Registrasi sukses.",
        hint1: "Periksa hubungan antara dua input password.",
        hint2: "Isi Password dengan 'Rahasia123' dan Konfirmasi Password dengan 'Salah999', lalu klik Daftar.",
        xpReward: 80,
      },
      {
        id: "age-under-18",
        areaId: "age",
        area: "Batas Umur",
        symptomOption: "Umur di bawah 18 tahun (misal 15 atau 17) tidak ditolak",
        shortLabel: "Umur < 18 tahun lolos validasi",
        expectedSeverity: "Major",
        expectedPriority: "Medium",
        rootCause:
          "Validasi batas bawah umur di Sprint 2 salah menuliskan kondisi `age < 0` alih-alih `age < 18`.",
        idealReport:
          "[Register] Pendaftar di bawah batas umur 18 tahun (BVA: 17) lolos registrasi. Expected: Ditolak sesuai Spec #4 (min 18 tahun). Actual: Akun berhasil dibuat.",
        hint1: "Uji titik batas bawah (min - 1) pada kolom Umur.",
        hint2: "Masukkan umur 17 tahun di Sprint 2 dan perhatikan apakah error muncul.",
        xpReward: 80,
      },
      {
        id: "terms-not-required",
        areaId: "terms",
        area: "Syarat & Ketentuan",
        symptomOption: "Form tetap berhasil dikirim meski Syarat & Ketentuan belum dicentang",
        shortLabel: "Checkbox S&K tidak wajib dicentang",
        expectedSeverity: "Minor",
        expectedPriority: "Medium",
        rootCause:
          "Flag pengecekan checkbox `agreeTerms` terlewat pada validasi form Sprint 2.",
        idealReport:
          "[Register] Registrasi berhasil tanpa menyetujui Syarat & Ketentuan. Expected: Muncul peringatan wajib mencentang S&K. Actual: Registrasi tetap sukses.",
        hint1: "Coba submit form tanpa menyentuh bagian paling bawah form.",
        hint2: "Biarkan checkbox 'Saya menyetujui Syarat & Ketentuan' kosong lalu klik Daftar.",
        xpReward: 80,
      },
    ],
  },
  {
    slug: "mini-ecommerce",
    contractNumber: "Kontrak #02",
    rpgTitle: "Keranjang Nusantara Gear",
    appTitle: "Nusantara Gear Store: Mini E-Commerce Cart",
    fakeUrl: "https://shop.testcraft.demo/cart",
    difficulty: "ADEPT",
    description:
      "Simulasi belanja dengan produk, kuantitas, kode promo, ongkir, dan checkout. Temukan 5 bug fungsional & kalkulasi yang muncul di Sprint 2!",
    specs: [
      "Spec #1: Kuantitas (Qty) setiap produk minimal adalah 1. Untuk menghilangkan produk, gunakan tombol Hapus.",
      "Spec #2: Kode promo (HEMAT500 = potongan Rp 500.000, DISKON50 = Rp 50.000) tidak boleh membuat Total Bayar menjadi negatif (minimal Rp 0).",
      "Spec #3: Jika seluruh barang dihapus dari keranjang (keranjang kosong), potongan promo harus otomatis ter-reset dan Total menjadi Rp 0.",
      "Spec #4: Gratis Ongkir otomatis berlaku jika Subtotal minimal Rp 500.000 (inklusif). Di bawah Rp 500.000, ongkir Rp 25.000.",
      "Spec #5: Tombol Checkout tidak boleh memproses pesanan jika keranjang dalam kondisi kosong (0 item).",
    ],
    areas: [
      { id: "promo", label: "Kalkulasi & Promo" },
      { id: "cart", label: "Keranjang (Qty)" },
      { id: "shipping", label: "Pengiriman" },
      { id: "checkout", label: "Checkout" },
      { id: "ui", label: "Tampilan UI" },
    ],
    distractorSymptoms: [
      {
        id: "dist-promo",
        areaId: "promo",
        symptomOption: "Kode promo 'ASAL123' ditolak dengan pesan 'Kode promo tidak valid'",
        explanation:
          "Menolak kode promo yang tidak terdaftar adalah perilaku yang benar (Negative Test Pass), bukan bug.",
      },
      {
        id: "dist-ship",
        areaId: "shipping",
        symptomOption: "Ongkir Rp 25.000 dikenakan saat subtotal Rp 450.000",
        explanation:
          "Sesuai Spec #4, di bawah Rp 500.000 memang dikenakan ongkir Rp 25.000. Coba uji tepat di angka batas Rp 500.000!",
      },
    ],
    bugs: [
      {
        id: "negative-total-voucher",
        areaId: "promo",
        area: "Kalkulasi & Promo",
        symptomOption: "Total bayar menjadi negatif saat voucher melebihi subtotal",
        shortLabel: "Total bayar jadi minus karena voucher",
        expectedSeverity: "Critical",
        expectedPriority: "High",
        rootCause:
          "Perhitungan total di Sprint 2 langsung `subtotal + shipping - discount` tanpa `Math.max(0, ...)`.",
        idealReport:
          "[Cart] Total bayar menjadi negatif (Rp -25.000 / Rp -50.000) saat menerapkan kode promo HEMAT500 pada subtotal Rp 450.000. Expected: Total minimal Rp 0. Actual: Total bernilai negatif.",
        hint1: "Coba terapkan kode voucher bernilai besar pada keranjang berisi 1 item.",
        hint2: "Masukkan kode promo 'HEMAT500' lalu lihat angka Total Bayar.",
        xpReward: 100,
      },
      {
        id: "qty-zero-negative",
        areaId: "cart",
        area: "Keranjang (Qty)",
        symptomOption: "Tombol kurang (−) bisa menurunkan Qty hingga 0 atau negatif",
        shortLabel: "Qty produk bisa 0 atau minus",
        expectedSeverity: "Major",
        expectedPriority: "High",
        rootCause:
          "Handler tombol kurangi Qty tidak memiliki guard `Math.max(1, item.qty - 1)` di Sprint 2.",
        idealReport:
          "[Cart] Kuantitas produk dapat dikurangi sampai 0 bahkan -1 yang menyebabkan subtotal minus. Expected: Batas minimum Qty adalah 1. Actual: Qty turun ke 0 dan -1.",
        hint1: "Coba klik tombol minus (−) berkali-kali pada produk di keranjang.",
        hint2: "Klik tombol (−) saat Qty masih 1, lalu perhatikan Qty berubah jadi 0 dan -1.",
        xpReward: 100,
      },
      {
        id: "remove-stale-total",
        areaId: "cart",
        area: "Keranjang (Qty)",
        symptomOption: "Menghapus semua item tidak mereset potongan promo yang masih menempel",
        shortLabel: "Promo tidak reset saat keranjang kosong",
        expectedSeverity: "Major",
        expectedPriority: "Medium",
        rootCause:
          "State `appliedPromo` tidak dibersihkan saat fungsi `removeItem` mengosongkan keranjang.",
        idealReport:
          "[Cart] Setelah menerapkan promo lalu menghapus semua item, nilai potongan promo tetap tersisa sehingga Total jadi minus. Expected: Promo ter-reset dan Total Rp 0.",
        hint1: "Kombinasikan dua aksi: aktifkan promo dulu, lalu hapus barang di keranjang.",
        hint2: "Terapkan promo DISKON50 atau HEMAT500, lalu klik Hapus pada semua produk.",
        xpReward: 100,
      },
      {
        id: "free-shipping-wrong",
        areaId: "shipping",
        area: "Pengiriman",
        symptomOption: "Subtotal tepat Rp 500.000 tetap dikenakan ongkir Rp 25.000 (bug batas BVA)",
        shortLabel: "Gratis ongkir gagal di batas tepat Rp 500.000",
        expectedSeverity: "Minor",
        expectedPriority: "Medium",
        rootCause:
          "Kesalahan klasik Boundary Value: kode Sprint 2 memakai `subtotal > 500000` alih-alih `subtotal >= 500000`.",
        idealReport:
          "[Cart] Gratis ongkir tidak aktif saat subtotal tepat Rp 500.000 (off-by-one bug). Expected: Ongkir Rp 0 sesuai Spec #4 (minimal Rp 500.000 inklusif). Actual: Masih ditagih Rp 25.000.",
        hint1: "Ingat teknik BVA! Buat subtotal bernilai tepat di titik batas gratis ongkir.",
        hint2: "Tambahkan produk Deskmat (Rp 50.000) bersama Keyboard (Rp 450.000) agar subtotal tepat Rp 500.000, lalu cek biaya ongkir.",
        xpReward: 100,
      },
      {
        id: "checkout-empty-cart",
        areaId: "checkout",
        area: "Checkout",
        symptomOption: "Keranjang kosong tetap bisa di-Checkout dan menampilkan pesanan sukses",
        shortLabel: "Checkout berhasil meski keranjang kosong",
        expectedSeverity: "Major",
        expectedPriority: "High",
        rootCause:
          "Tombol Checkout tidak di-disable dan handler submit tidak mengecek `items.length === 0` pada Sprint 2.",
        idealReport:
          "[Checkout] User tetap dapat menyelesaikan checkout saat keranjang kosong (0 item). Expected: Checkout diblokir/disabled. Actual: Muncul notifikasi 'Pesanan Berhasil Dibuat'.",
        hint1: "Lakukan Negative Testing pada tombol Checkout saat tidak ada produk.",
        hint2: "Hapus semua barang di keranjang lalu coba klik tombol 'Checkout Sekarang'.",
        xpReward: 100,
      },
    ],
  },
];

export const BUG_CASES_EN: BugCase[] = [
  {
    slug: "form-registrasi",
    contractNumber: "Contract #01",
    rpgTitle: "Gate of Portal Registration",
    appTitle: "Employee Portal: Account Registration Form",
    fakeUrl: "https://portal.testcraft.demo/register",
    difficulty: "NOVICE",
    description:
      "Test a signup form against 5 official PRD rules. Compare Sprint 1 (Clean) vs Sprint 2 (Buggy) to catch all 5 validation defects.",
    specs: [
      "Spec #1: Email address must use a valid format (containing '@' and a domain with '.').",
      "Spec #2: Password must be at least 8 characters long.",
      "Spec #3: Confirm Password must match Password exactly.",
      "Spec #4: Registrant age must be between 18 and 60 years old (inclusive).",
      "Spec #5: Terms & Conditions checkbox must be checked before submission succeeds.",
    ],
    areas: [
      { id: "email", label: "Email Validation" },
      { id: "password", label: "Password Security" },
      { id: "age", label: "Age Boundary" },
      { id: "terms", label: "Terms & Conditions" },
      { id: "ui", label: "UI Styling" },
    ],
    distractorSymptoms: [
      {
        id: "dist-hover",
        areaId: "ui",
        symptomOption: "Submit button turns darker blue on hover",
        explanation:
          "Button hover feedback is normal good UX and does not violate any specification.",
      },
      {
        id: "dist-age-18",
        areaId: "age",
        symptomOption: "Age exactly 18 is accepted by the system",
        explanation:
          "Per Spec #4 ('18 to 60 inclusive'), age 18 should be accepted. Try testing the invalid boundary like 17!",
      },
    ],
    bugs: [
      {
        id: "email-no-at",
        areaId: "email",
        area: "Email Validation",
        symptomOption: "Email without '@' symbol is accepted on submit",
        shortLabel: "Email missing '@' passes validation",
        expectedSeverity: "Major",
        expectedPriority: "High",
        rootCause:
          "Developer only checked `email.length > 0` in Sprint 2 without validating '@' and domain format.",
        idealReport:
          "[Register] Form accepts invalid email without '@'. Steps: Enter 'john123' as email, fill other fields, click Register. Expected: Email format error. Actual: Account created.",
        hint1: "Run Negative Testing on the Email field with malformed text.",
        hint2: "Enter text without '@' (e.g., 'johngmailcom') and submit in Sprint 2.",
        xpReward: 80,
      },
      {
        id: "password-under-8",
        areaId: "password",
        area: "Password Security",
        symptomOption: "Password shorter than 8 characters is still accepted",
        shortLabel: "Password < 8 chars passes",
        expectedSeverity: "Critical",
        expectedPriority: "High",
        rootCause:
          "Minimum length check (`password.length >= 8`) was accidentally dropped in Sprint 2.",
        idealReport:
          "[Register] Password under 8 chars (BVA: 7 chars) is accepted. Expected: Validation error requiring at least 8 chars. Actual: Account created.",
        hint1: "Apply Boundary Value Analysis to the Password field.",
        hint2: "Enter a 5 or 7 character password (below min 8) and submit.",
        xpReward: 80,
      },
      {
        id: "confirm-mismatch",
        areaId: "password",
        area: "Password Security",
        symptomOption: "Mismatched Confirm Password is still accepted",
        shortLabel: "Confirm password mismatch ignored",
        expectedSeverity: "Critical",
        expectedPriority: "High",
        rootCause:
          "Equality check `password === confirmPassword` was omitted from Sprint 2 submit handler.",
        idealReport:
          "[Register] Registration succeeds even when Password and Confirm Password differ. Expected: Mismatch error. Actual: Registration succeeds.",
        hint1: "Check the relationship between the two password fields.",
        hint2: "Fill Password with 'Secret123' and Confirm Password with 'Wrong999', then submit.",
        xpReward: 80,
      },
      {
        id: "age-under-18",
        areaId: "age",
        area: "Age Boundary",
        symptomOption: "Age under 18 (e.g. 15 or 17) is not rejected",
        shortLabel: "Age < 18 passes validation",
        expectedSeverity: "Major",
        expectedPriority: "Medium",
        rootCause:
          "Lower bound check in Sprint 2 mistakenly checks `age < 0` instead of `age < 18`.",
        idealReport:
          "[Register] User aged 17 (BVA: min-1) passes registration. Expected: Rejected per Spec #4 (min 18). Actual: Account created.",
        hint1: "Test the lower boundary (min - 1) on the Age input.",
        hint2: "Enter age 17 in Sprint 2 and observe whether an error appears.",
        xpReward: 80,
      },
      {
        id: "terms-not-required",
        areaId: "terms",
        area: "Terms & Conditions",
        symptomOption: "Form submits successfully even when Terms & Conditions is unchecked",
        shortLabel: "Unchecked Terms checkbox allowed",
        expectedSeverity: "Minor",
        expectedPriority: "Medium",
        rootCause:
          "Validation of the `agreeTerms` checkbox flag was skipped in Sprint 2.",
        idealReport:
          "[Register] Registration succeeds without accepting Terms & Conditions. Expected: Required checkbox warning. Actual: Form submits cleanly.",
        hint1: "Try submitting without interacting with the bottom of the form.",
        hint2: "Uncheck the Terms & Conditions box and click Register.",
        xpReward: 80,
      },
    ],
  },
  {
    slug: "mini-ecommerce",
    contractNumber: "Contract #02",
    rpgTitle: "Nusantara Gear Cart",
    appTitle: "Nusantara Gear Store: Mini E-Commerce Cart",
    fakeUrl: "https://shop.testcraft.demo/cart",
    difficulty: "ADEPT",
    description:
      "Shopping cart simulation with products, quantities, promo codes, shipping fee, and checkout. Hunt down 5 functional & calculation bugs introduced in Sprint 2!",
    specs: [
      "Spec #1: Minimum quantity (Qty) per cart item is 1. To remove an item, use the Delete button.",
      "Spec #2: Promo codes (HEMAT500 = Rp 500,000 off, DISKON50 = Rp 50,000 off) must never produce a negative Total (minimum Rp 0).",
      "Spec #3: Removing all items from the cart must automatically reset any applied promo so Total is Rp 0.",
      "Spec #4: Free Shipping applies when Subtotal is at least Rp 500,000 (inclusive). Below Rp 500,000, shipping costs Rp 25,000.",
      "Spec #5: Checkout must not succeed when the shopping cart is empty (0 items).",
    ],
    areas: [
      { id: "promo", label: "Calculation & Promo" },
      { id: "cart", label: "Cart Quantity" },
      { id: "shipping", label: "Shipping" },
      { id: "checkout", label: "Checkout" },
      { id: "ui", label: "UI Styling" },
    ],
    distractorSymptoms: [
      {
        id: "dist-promo",
        areaId: "promo",
        symptomOption: "Invalid promo code 'ASAL123' is rejected with an error message",
        explanation:
          "Rejecting unknown promo codes is expected negative-testing behavior, not a bug.",
      },
      {
        id: "dist-ship",
        areaId: "shipping",
        symptomOption: "Rp 25,000 shipping fee is charged when subtotal is Rp 450,000",
        explanation:
          "Per Spec #4, orders below Rp 500,000 incur Rp 25,000 shipping. Try testing right at the Rp 500,000 boundary!",
      },
    ],
    bugs: [
      {
        id: "negative-total-voucher",
        areaId: "promo",
        area: "Calculation & Promo",
        symptomOption: "Total amount turns negative when voucher exceeds subtotal",
        shortLabel: "Negative total from large voucher",
        expectedSeverity: "Critical",
        expectedPriority: "High",
        rootCause:
          "Sprint 2 computes `subtotal + shipping - discount` directly without clamping via `Math.max(0, ...)`.",
        idealReport:
          "[Cart] Total becomes negative (Rp -25,000) when applying HEMAT500 to a Rp 450,000 cart. Expected: Total clamped at Rp 0. Actual: Displays negative total.",
        hint1: "Apply a high-value promo code to a single-item cart.",
        hint2: "Apply promo 'HEMAT500' and inspect the Total Bayar line.",
        xpReward: 100,
      },
      {
        id: "qty-zero-negative",
        areaId: "cart",
        area: "Cart Quantity",
        symptomOption: "Minus (−) button allows Qty to drop to 0 or negative numbers",
        shortLabel: "Product Qty can become 0 or negative",
        expectedSeverity: "Major",
        expectedPriority: "High",
        rootCause:
          "Decrement handler lacks `Math.max(1, item.qty - 1)` guard in Sprint 2.",
        idealReport:
          "[Cart] Clicking (−) lowers item quantity to 0 and -1, making subtotal negative. Expected: Qty cannot go below 1. Actual: Drops to 0 and -1.",
        hint1: "Click the minus (−) button repeatedly on an item in the cart.",
        hint2: "Click (−) when Qty is 1 and observe Qty dropping to 0 and -1.",
        xpReward: 100,
      },
      {
        id: "remove-stale-total",
        areaId: "cart",
        area: "Cart Quantity",
        symptomOption: "Removing all items fails to clear an already-applied promo discount",
        shortLabel: "Promo stays active after emptying cart",
        expectedSeverity: "Major",
        expectedPriority: "Medium",
        rootCause:
          "`appliedPromo` state is not cleared when `removeItem` empties the cart.",
        idealReport:
          "[Cart] Applying a promo then deleting all items leaves the discount attached, producing a negative total. Expected: Promo resets and Total is Rp 0.",
        hint1: "Combine two actions: apply a promo first, then delete all items.",
        hint2: "Apply DISKON50 or HEMAT500, then click the trash icon on every cart item.",
        xpReward: 100,
      },
      {
        id: "free-shipping-wrong",
        areaId: "shipping",
        area: "Shipping",
        symptomOption: "Subtotal of exactly Rp 500,000 still charges Rp 25,000 shipping (BVA off-by-one)",
        shortLabel: "Free shipping fails at exact Rp 500,000 boundary",
        expectedSeverity: "Minor",
        expectedPriority: "Medium",
        rootCause:
          "Classic BVA off-by-one bug: Sprint 2 uses `subtotal > 500000` instead of `subtotal >= 500000`.",
        idealReport:
          "[Cart] Free shipping does not activate at exact subtotal Rp 500,000. Expected: Rp 0 shipping per Spec #4 (inclusive). Actual: Charges Rp 25,000.",
        hint1: "Think BVA! Build a cart whose subtotal equals the exact free-shipping threshold.",
        hint2: "Add Deskmat (Rp 50,000) alongside Keyboard (Rp 450,000) to hit Rp 500,000, then check shipping.",
        xpReward: 100,
      },
      {
        id: "checkout-empty-cart",
        areaId: "checkout",
        area: "Checkout",
        symptomOption: "Empty cart still allows Checkout and shows order success",
        shortLabel: "Checkout succeeds with 0 items",
        expectedSeverity: "Major",
        expectedPriority: "High",
        rootCause:
          "Checkout button and handler do not guard against `items.length === 0` in Sprint 2.",
        idealReport:
          "[Checkout] Users can complete checkout with an empty cart (0 items). Expected: Blocked with validation error. Actual: Displays order success.",
        hint1: "Run Negative Testing on the Checkout button with an empty cart.",
        hint2: "Delete all items from the cart and click Checkout.",
        xpReward: 100,
      },
    ],
  },
];

export function getBugCases(lang: Lang): BugCase[] {
  return lang === "en" ? BUG_CASES_EN : BUG_CASES;
}

export function getBugCaseBySlug(slug: string, lang: Lang = "id"): BugCase | undefined {
  return getBugCases(lang).find((c) => c.slug === slug);
}
