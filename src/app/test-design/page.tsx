"use client";

import React, { useState } from "react";
import {
  FlaskConical,
  Plus,
  X,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { useLanguage } from "@/context/LanguageContext";

interface BvaScenario {
  id: string;
  rpgName: string;
  title: string;
  rule: string;
  unit: string;
  min: number;
  max: number;
  xpReward: number;
  hint: string;
}

export default function TestDesignPage() {
  const { tx } = useLanguage();
  const { progress, completeBvaLab } = useProgress();

  const scenarios: BvaScenario[] = [
    {
      id: "age-verification",
      rpgName: tx("Ramuan Batas Usia", "Potion of Age Bounds"),
      title: tx("Validasi Umur Pendaftaran Anggota", "Member Registration Age Validation"),
      rule: tx(
        "Pengguna hanya boleh mendaftar jika berumur antara 18 sampai 60 tahun (inklusif).",
        "Users may only register if their age is between 18 and 60 years old (inclusive)."
      ),
      unit: tx("tahun", "years"),
      min: 18,
      max: 60,
      xpReward: 120,
      hint: tx(
        "Gunakan 2-Point BVA (min-1, min, max, max+1) ditambah 1 nilai perwakilan di tengah rentang valid.",
        "Use 2-Point BVA (min-1, min, max, max+1) plus 1 representative value in the middle of the valid partition."
      ),
    },
    {
      id: "voucher-range",
      rpgName: tx("Eliksir Batas Voucher", "Elixir of Voucher Limits"),
      title: tx("Nominal Belanja Promo (dalam Ribu Rupiah)", "Promo Order Range (in Thousands)"),
      rule: tx(
        "Kode promo aktif untuk total belanja minimal 100 ribu hingga maksimal 500 ribu (inklusif).",
        "Promo code is valid for orders from a minimum of 100k up to a maximum of 500k (inclusive)."
      ),
      unit: tx("ribu Rp", "k"),
      min: 100,
      max: 500,
      xpReward: 120,
      hint: tx(
        "Periksa angka tepat di bawah 100, tepat di 100, tengah-tengah valid, tepat di 500, dan tepat di atas 500.",
        "Test just below 100, right at 100, a valid middle value, right at 500, and just above 500."
      ),
    },
    {
      id: "password-length",
      rpgName: tx("Segel Panjang Sandi", "Seal of Password Length"),
      title: tx("Panjang Karakter Password Akun", "Account Password Length Policy"),
      rule: tx(
        "Password harus memiliki panjang minimal 8 karakter dan maksimal 20 karakter (inklusif).",
        "Passwords must be at least 8 characters and at most 20 characters long (inclusive)."
      ),
      unit: tx("karakter", "chars"),
      min: 8,
      max: 20,
      xpReward: 130,
      hint: tx(
        "Titik rawan bug off-by-one (< vs <=) berada pada panjang 7, 8, 20, dan 21 karakter.",
        "Classic off-by-one (< vs <=) boundaries sit at lengths 7, 8, 20, and 21 characters."
      ),
    },
  ];

  const [selectedId, setSelectedId] = useState<string>(scenarios[0].id);
  const [inputVal, setInputVal] = useState<string>("");
  const [testValuesByLab, setTestValuesByLab] = useState<Record<string, number[]>>({
    "age-verification": [18, 30],
    "voucher-range": [],
    "password-length": [],
  });
  const [evaluated, setEvaluated] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState(false);

  const scenario = scenarios.find((s) => s.id === selectedId) ?? scenarios[0];
  const values = testValuesByLab[scenario.id] ?? [];
  const isEvaluated = Boolean(evaluated[scenario.id]);
  const isCompleted = progress.completedBvaLabs.includes(scenario.id);

  const criticalPoints = [
    { label: "min - 1 (Invalid)", value: scenario.min - 1 },
    { label: "min (Valid)", value: scenario.min },
    { label: "max (Valid)", value: scenario.max },
    { label: "max + 1 (Invalid)", value: scenario.max + 1 },
  ];

  const hasInvalidLow = values.some((v) => v < scenario.min);
  const hasValidMid = values.some((v) => v > scenario.min && v < scenario.max);
  const hasValidAny = values.some((v) => v >= scenario.min && v <= scenario.max);
  const hasInvalidHigh = values.some((v) => v > scenario.max);

  const coveredBoundaries = criticalPoints.filter((cp) => values.includes(cp.value)).length;
  const bvaScore = Math.round((coveredBoundaries / 4) * 100);
  const epCount = [hasInvalidLow, hasValidAny, hasInvalidHigh].filter(Boolean).length;
  const epScore = Math.round((epCount / 3) * 100);
  const isEfficient = values.length <= 8;
  const fullPass = coveredBoundaries === 4 && epCount === 3;

  const handleAddValue = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputVal.trim();
    if (!trimmed) return;
    const num = Number(trimmed);
    if (!Number.isFinite(num)) return;
    if (!values.includes(num)) {
      setTestValuesByLab((prev) => ({
        ...prev,
        [scenario.id]: [...(prev[scenario.id] ?? []), num].sort((a, b) => a - b),
      }));
    }
    setInputVal("");
  };

  const handleRemoveValue = (val: number) => {
    setTestValuesByLab((prev) => ({
      ...prev,
      [scenario.id]: (prev[scenario.id] ?? []).filter((v) => v !== val),
    }));
  };

  const handleEvaluate = () => {
    setEvaluated((prev) => ({ ...prev, [scenario.id]: true }));
    if (fullPass) {
      completeBvaLab(scenario.id, scenario.xpReward, 20);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest font-rpg" style={{ color: "var(--arcane)" }}>
            02 · Alchemy Forge — Test Design Studio
          </div>
          <h1 className="font-rpg text-2xl sm:text-3xl font-bold mt-1">
            {tx(
              "Latihan Boundary Value Analysis & Equivalence Partitioning",
              "Interactive Boundary Value Analysis & Equivalence Partitioning"
            )}
          </h1>
          <p className="text-sm mt-1.5 max-w-2xl" style={{ color: "var(--text-muted)" }}>
            {tx(
              "Racik set angka uji paling efisien untuk menemukan bug di titik batas (min-1, min, max, max+1) dan partisi valid/invalid sesuai silabus ISTQB CTFL 4.0.",
              "Craft the leanest test data set covering critical boundaries (min-1, min, max, max+1) and valid/invalid partitions per ISTQB CTFL 4.0."
            )}
          </p>
        </div>

        <div className="rpg-card rounded-lg px-4 py-3 text-xs shrink-0">
          <div style={{ color: "var(--text-muted)" }}>{tx("Lab Selesai", "Labs Completed")}</div>
          <div className="font-code text-base font-bold mt-0.5" style={{ color: "var(--arcane)" }}>
            {progress.completedBvaLabs.length} / {scenarios.length}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {scenarios.map((item) => {
          const active = item.id === scenario.id;
          const done = progress.completedBvaLabs.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedId(item.id);
                setShowHint(false);
              }}
              data-testid={`bva-tab-${item.id}`}
              className="rpg-card rounded-lg p-4 text-left cursor-pointer transition-colors"
              style={{
                borderColor: active ? "var(--gold)" : "var(--border)",
                backgroundColor: active ? "var(--surface-elevated)" : "var(--surface)",
              }}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-rpg font-bold" style={{ color: active ? "var(--gold)" : "var(--text)" }}>
                  {item.rpgName}
                </span>
                {done ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: "var(--emerald)" }} />
                ) : (
                  <span className="font-code text-[11px]" style={{ color: "var(--arcane)" }}>
                    +{item.xpReward} XP
                  </span>
                )}
              </div>
              <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                {item.title}
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 rpg-card rpg-card-ornate rounded-lg p-6 space-y-5">
          <div className="flex items-start justify-between gap-3 pb-3" style={{ borderBottom: "1px solid var(--border)" }}>
            <div>
              <div className="text-xs font-code uppercase" style={{ color: "var(--gold)" }}>
                {tx("Spesifikasi Aturan Bisnis", "Business Rule Specification")}
              </div>
              <h2 className="font-rpg text-lg font-bold mt-0.5">{scenario.title}</h2>
            </div>
            <FlaskConical className="w-5 h-5 shrink-0" style={{ color: "var(--arcane)" }} />
          </div>

          <div
            className="rounded p-4 text-sm leading-relaxed"
            style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
          >
            {scenario.rule}
          </div>

          <form onSubmit={handleAddValue} className="space-y-2">
            <label htmlFor="bva-input" className="block text-xs font-medium" style={{ color: "var(--text-muted)" }}>
              {tx(
                `Masukkan Data Uji (${scenario.unit}) — ketik angka lalu klik Tambah:`,
                `Enter Test Data (${scenario.unit}) — type a number and click Add:`
              )}
            </label>
            <div className="flex gap-2">
              <input
                id="bva-input"
                data-testid="bva-value-input"
                type="number"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder={tx(`Contoh: ${scenario.min - 1}, ${scenario.min}, ...`, `Example: ${scenario.min - 1}, ${scenario.min}, ...`)}
                className="flex-1 px-3.5 py-2 rounded text-sm font-code"
                style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
              />
              <button
                type="submit"
                data-testid="bva-add-btn"
                className="btn-outline px-4 py-2 rounded text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                {tx("Tambah", "Add")}
              </button>
            </div>
          </form>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span style={{ color: "var(--text-muted)" }}>
                {tx(`Data Uji Terkumpul (${values.length} angka):`, `Collected Test Inputs (${values.length} values):`)}
              </span>
              {values.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    setTestValuesByLab((prev) => ({ ...prev, [scenario.id]: [] }))
                  }
                  className="inline-flex items-center gap-1 cursor-pointer hover:underline"
                  style={{ color: "var(--text-muted)" }}
                >
                  <RotateCcw className="w-3 h-3" />
                  {tx("Kosongkan", "Clear")}
                </button>
              )}
            </div>

            <div
              className="min-h-[60px] rounded p-3 flex flex-wrap gap-2 items-center"
              style={{ backgroundColor: "var(--bg)", border: "1px dashed var(--border)" }}
            >
              {values.length === 0 ? (
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {tx(
                    "Belum ada data uji. Tambahkan angka batas bawah, nilai valid, dan batas atas.",
                    "No test data yet. Add lower boundary, valid middle, and upper boundary values."
                  )}
                </span>
              ) : (
                values.map((v) => {
                  const isValidRange = v >= scenario.min && v <= scenario.max;
                  return (
                    <span
                      key={v}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded font-code text-xs"
                      style={{
                        backgroundColor: isValidRange ? "var(--emerald-soft)" : "var(--crimson-soft)",
                        color: isValidRange ? "var(--emerald)" : "var(--crimson)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {v}
                      <button
                        type="button"
                        onClick={() => handleRemoveValue(v)}
                        aria-label={tx(`Hapus nilai ${v}`, `Remove value ${v}`)}
                        className="cursor-pointer opacity-75 hover:opacity-100"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  );
                })
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={handleEvaluate}
              disabled={values.length === 0}
              data-testid="bva-evaluate-btn"
              className="btn-gold px-5 py-2.5 rounded text-xs font-semibold cursor-pointer disabled:opacity-50 inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              {tx("Evaluasi Racikan Data Uji", "Evaluate Test Data Set")}
            </button>

            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="btn-outline px-3.5 py-2 rounded text-xs cursor-pointer"
            >
              {showHint ? tx("Sembunyikan Hint", "Hide Hint") : tx("Lihat Hint BVA", "Show BVA Hint")}
            </button>
          </div>

          {showHint && (
            <div
              className="rounded p-3 text-xs leading-relaxed"
              style={{ backgroundColor: "var(--amber-soft)", color: "var(--amber)" }}
            >
              <strong>Hint:</strong> {scenario.hint}
            </div>
          )}
        </section>

        <section className="lg:col-span-5 rpg-card rounded-lg p-6 space-y-5">
          <div className="pb-3" style={{ borderBottom: "1px solid var(--border)" }}>
            <div className="font-rpg text-base font-bold" style={{ color: "var(--gold)" }}>
              {tx("Hasil Evaluasi Coverage", "Coverage Evaluation")}
            </div>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              {tx(
                "Pastikan semua 4 titik kritis BVA & 3 partisi EP tercakup secara efisien.",
                "Ensure all 4 critical BVA points & 3 EP partitions are covered efficiently."
              )}
            </p>
          </div>

          {!isEvaluated ? (
            <div
              className="rounded p-5 text-center text-xs space-y-2"
              style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-muted)" }}
            >
              <FlaskConical className="w-7 h-7 mx-auto opacity-60" style={{ color: "var(--arcane)" }} />
              <p>
                {tx(
                  "Tambahkan angka uji di sebelah kiri lalu klik Evaluasi Racikan Data Uji untuk melihat skor coverage.",
                  "Add test values on the left, then click Evaluate Test Data Set to see your coverage score."
                )}
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-xs" data-testid="bva-evaluation-result">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded p-3" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}>
                  <div style={{ color: "var(--text-muted)" }}>BVA Coverage</div>
                  <div
                    className="font-code text-xl font-bold mt-0.5"
                    style={{ color: bvaScore === 100 ? "var(--emerald)" : "var(--amber)" }}
                  >
                    {bvaScore}%
                  </div>
                </div>
                <div className="rounded p-3" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}>
                  <div style={{ color: "var(--text-muted)" }}>EP Coverage</div>
                  <div
                    className="font-code text-xl font-bold mt-0.5"
                    style={{ color: epScore === 100 ? "var(--emerald)" : "var(--amber)" }}
                  >
                    {epScore}%
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-semibold" style={{ color: "var(--text)" }}>
                  {tx("Checklist 2-Point BVA (4 Titik Kritis):", "2-Point BVA Checklist (4 Critical Points):")}
                </div>
                {criticalPoints.map((cp) => {
                  const hit = values.includes(cp.value);
                  return (
                    <div
                      key={cp.label}
                      className="flex items-center justify-between px-3 py-2 rounded"
                      style={{
                        backgroundColor: hit ? "var(--emerald-soft)" : "var(--crimson-soft)",
                        color: hit ? "var(--emerald)" : "var(--crimson)",
                      }}
                    >
                      <span>{cp.label}</span>
                      <span className="font-code font-semibold">
                        {hit ? `${cp.value} ✓` : tx("Belum diuji", "Not tested")}
                      </span>
                    </div>
                  );
                })}
              </div>

              {!isEfficient && (
                <div
                  className="rounded p-3 flex items-start gap-2"
                  style={{ backgroundColor: "var(--amber-soft)", color: "var(--amber)" }}
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    {tx(
                      `Catatan efisiensi: Kamu memasukkan ${values.length} angka. Cukup 5–6 angka kunci agar eksekusi tes cepat.`,
                      `Efficiency note: You entered ${values.length} values. In practice, 5–6 key numbers keep suites fast.`
                    )}
                  </span>
                </div>
              )}

              {fullPass ? (
                <div
                  className="rounded p-3.5 flex items-start gap-2.5"
                  style={{ backgroundColor: "var(--emerald-soft)", border: "1px solid rgba(52,168,118,0.35)", color: "var(--emerald)" }}
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <div>
                    <div className="font-bold">
                      {isCompleted
                        ? tx("Sempurna! Lab Tercatat Selesai", "Perfect! Lab Completed")
                        : tx(`Sempurna! +${scenario.xpReward} XP & +20 Gold`, `Perfect! +${scenario.xpReward} XP & +20 Gold`)}
                    </div>
                    <p className="mt-0.5 opacity-90">
                      {tx(
                        "Seluruh titik batas kritis & partisi valid/invalid berhasil tercakup!",
                        "All critical boundary points and valid/invalid partitions are covered!"
                      )}{" "}
                      {!hasValidMid &&
                        tx(
                          "Tip pro: tambahkan 1 angka di tengah rentang valid.",
                          "Pro tip: include 1 mid-range valid value too."
                        )}
                    </p>
                  </div>
                </div>
              ) : (
                <div
                  className="rounded p-3 text-xs"
                  style={{ backgroundColor: "var(--surface-elevated)", color: "var(--text-muted)" }}
                >
                  {tx(
                    `Lengkapi titik batas yang masih merah di atas lalu klik Evaluasi lagi untuk klaim +${scenario.xpReward} XP.`,
                    `Add the missing red boundary points above and re-evaluate to claim +${scenario.xpReward} XP.`
                  )}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
