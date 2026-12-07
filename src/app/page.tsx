"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { useLanguage } from "@/context/LanguageContext";
import { LESSONS } from "@/data/lessons";
import { getBugCases } from "@/data/bugCases";

export default function HomePage() {
  const { lang, tx } = useLanguage();
  const { progress, levelInfo, levelPercent, equippedTitleObj, completeTrialQuest } = useProgress();
  const [trialPrice, setTrialPrice] = useState<string>("50");
  const [calcValue, setCalcValue] = useState<number>(50);
  const [feedback, setFeedback] = useState<{ type: "hint" | "success"; text: string } | null>(null);

  const bugCases = getBugCases(lang);
  const discountedPrice = Math.round(calcValue * 0.9);
  const isBugTriggered = calcValue > 0 && calcValue < 100;

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(trialPrice);
    setCalcValue(Number.isFinite(num) && num >= 0 ? num : 0);
  };

  const handleReportTrialBug = () => {
    if (!isBugTriggered && !progress.trialQuestDone) {
      setFeedback({
        type: "hint",
        text: tx(
          "Uji dengan angka di bawah 100 Gold (misal 50 atau 99 untuk menguji titik batas), lalu tekan Hitung untuk membuktikan bug diskonnya.",
          "Test a value below 100 Gold (such as 50 or 99 to test the lower boundary), then click Calculate to verify the discount defect."
        ),
      });
      return;
    }
    const newlyDone = completeTrialQuest();
    setFeedback({
      type: "success",
      text: newlyDone
        ? tx(
            "Anomali terkonfirmasi. Kamu baru saja memakai Boundary Value Analysis dan menemukan logic bug (+50 XP dan +20 Gold tersimpan).",
            "Anomaly confirmed. You applied Boundary Value Analysis and caught a logic bug (+50 XP and +20 Gold saved)."
          )
        : tx(
            "Trial Quest sudah selesai. Lanjutkan ke Codex atau Bounty Board untuk mengumpulkan XP dan Guild Gold berikutnya.",
            "Trial Quest is already complete. Continue in the Codex or Bounty Board to earn your next XP and Guild Gold."
          ),
    });
  };

  const guildChambers = [
    {
      numeral: "I",
      href: "/learn",
      rpg: "Codex",
      qa: tx("Kurikulum ISTQB 4.0 & Mini Kuis", "ISTQB 4.0 Curriculum & Quizzes"),
      scope: tx(
        "Lima bab ringkas dari QA mindset, STLC, BVA/EP, Severity vs Priority, hingga dasar API dan Playwright.",
        "Five concise chapters covering QA mindset, STLC, BVA/EP, Severity vs Priority, plus API and Playwright foundations."
      ),
      stat: `${progress.completedLessons.length}/${LESSONS.length} ${tx("bab", "tomes")}`,
    },
    {
      numeral: "II",
      href: "/test-design",
      rpg: "Alchemy Forge",
      qa: "Boundary Value Analysis & Equivalence Partitioning",
      scope: tx(
        "Racik kumpulan angka uji untuk skenario batas umur, voucher, dan panjang password dengan evaluasi coverage otomatis.",
        "Assemble lean test datasets for age limits, voucher ranges, and password length rules with live coverage grading."
      ),
      stat: `${progress.completedBvaLabs.length}/3 ${tx("lab", "labs")}`,
    },
    {
      numeral: "III",
      href: "/api-lab",
      rpg: "Arcane Relay",
      qa: tx("REST API Sandbox Nyata", "Live REST API Sandbox"),
      scope: tx(
        "Uji endpoint /api/sandbox/auth dan /api/sandbox/books langsung di browser atau salin cURL ke Postman dan Playwright.",
        "Test real /api/sandbox/auth and /api/sandbox/books endpoints in-browser or copy cURL into Postman and Playwright."
      ),
      stat: `${progress.completedApiMissions.length}/4 ${tx("misi", "missions")}`,
    },
    {
      numeral: "IV",
      href: "/automation-lab",
      rpg: "Golem Foundry",
      qa: tx("Arena Locator Playwright, Cypress, & Selenium", "Playwright, Cypress, & Selenium Obstacle Lab"),
      scope: tx(
        "Enam komponen DOM nyata: Dynamic ID, AJAX wait, flaky button, overlapped scroll, open Shadow DOM, dan iframe dengan toggle data-testid.",
        "Six real DOM hurdles: Dynamic ID, AJAX waits, flaky retries, overlapped scrolling, open Shadow DOM, and iframe with a data-testid toggle."
      ),
      stat: `${progress.completedAutomation.length}/6 ${tx("skenario", "obstacles")}`,
    },
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-20">
      {/* SECTION 1: ASYMMETRIC EDITORIAL HERO + LIVE TRIAL QUEST */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-7 pt-2 space-y-6">
          <h1 className="font-rpg text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.16] tracking-tight">
            {tx("Belajar ", "Learn ")}
            <span style={{ color: "var(--gold)" }}>Quality Assurance</span>
            {tx(" Lewat Bug Nyata, Bukan Sekadar Teori.", " Through Real Bugs, Not Static Theory.")}
          </h1>

          <p className="text-sm sm:text-base leading-relaxed max-w-xl" style={{ color: "var(--text-muted)" }}>
            {tx(
              "TestCraft adalah ruang latihan QA terbuka yang bisa langsung dipakai tanpa wajib login. Uji aplikasi berbug melawan dokumen PRD, racik data BVA/EP, tembak REST API asli, dan latih script Playwright. Progres tiap pengguna tersimpan otomatis di browser atau bisa disinkronkan lewat akun Supabase.",
              "TestCraft is an open QA practice guild you can use immediately with no required login. Test buggy apps against real PRDs, design BVA/EP datasets, call live REST APIs, and practice Playwright locators. Progress saves automatically in your browser and can sync across devices via Supabase."
            )}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/learn"
              data-testid="cta-start-learn"
              className="btn-gold px-6 py-3 min-h-[44px] inline-flex items-center rounded-sm text-sm font-semibold"
            >
              {tx("Mulai dari Codex QA", "Start in the QA Codex")}
            </Link>
            <Link
              href="/bug-hunt"
              data-testid="cta-bug-hunt"
              className="btn-outline px-6 py-3 min-h-[44px] inline-flex items-center rounded-sm text-sm font-medium"
            >
              {tx("Buka Arena Bug Hunt", "Open Bug Hunt Arena")}
            </Link>
          </div>
        </div>

        {/* Single Focal Elevated Ledger Card */}
        <div className="lg:col-span-5">
          <div className="rpg-card rpg-card-ornate rounded-sm p-6 space-y-4" data-testid="trial-quest-card">
            <div
              className="flex items-baseline justify-between gap-2 pb-3"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <div>
                <div className="font-rpg text-xs font-semibold" style={{ color: "var(--gold)" }}>
                  {tx("Latihan Cepat", "Quick Trial")}
                </div>
                <h2 className="text-base font-semibold mt-0.5">
                  {tx("Temukan 1 Bug di Kalkulator Diskon", "Catch 1 Bug in the Discount Calculator")}
                </h2>
              </div>
              <span
                className="font-code text-xs shrink-0"
                style={{ color: progress.trialQuestDone ? "var(--emerald)" : "var(--text-muted)" }}
              >
                {progress.trialQuestDone ? tx("1/1 selesai", "1/1 done") : "0/1"}
              </span>
            </div>

            <div
              className="rounded-sm p-3.5 text-xs space-y-1"
              style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
            >
              <div className="font-semibold" style={{ color: "var(--text)" }}>
                Acceptance Criteria
              </div>
              <p className="leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {tx(
                  "Diskon 10% hanya berlaku jika total belanja minimal 100 Gold. Di bawah 100 Gold, harga harus tetap utuh.",
                  "The 10% discount applies only when the order is at least 100 Gold. Below 100 Gold, no discount may apply."
                )}
              </p>
            </div>

            <form onSubmit={handleCalculate} className="flex gap-2">
              <div className="flex-1">
                <label htmlFor="trial-price" className="block text-xs mb-1.5" style={{ color: "var(--text-muted)" }}>
                  {tx("Total Belanja (Gold)", "Order Amount (Gold)")}
                </label>
                <input
                  id="trial-price"
                  data-testid="trial-price-input"
                  type="number"
                  min={0}
                  value={trialPrice}
                  onChange={(e) => setTrialPrice(e.target.value)}
                  className="w-full px-3 py-2.5 min-h-[44px] rounded-sm text-sm font-code"
                  style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  data-testid="trial-calc-btn"
                  className="btn-outline px-4 min-h-[44px] rounded-sm text-xs font-semibold"
                >
                  {tx("Hitung", "Calculate")}
                </button>
              </div>
            </form>

            <div
              className="flex items-center justify-between px-3.5 py-3 rounded-sm text-xs"
              style={{ backgroundColor: "var(--surface-elevated)", border: "1px solid var(--border)" }}
            >
              <span style={{ color: "var(--text-muted)" }}>{tx("Hasil Sistem (Actual):", "Actual Output:")}</span>
              <span className="font-code font-semibold text-sm" data-testid="trial-result">
                {discountedPrice} Gold{" "}
                {isBugTriggered ? (
                  <span className="text-xs font-sans font-medium" style={{ color: "var(--crimson)" }}>
                    {tx("(diskon tetap aktif)", "(discount still applied)")}
                  </span>
                ) : calcValue >= 100 ? (
                  <span className="text-xs font-sans font-medium" style={{ color: "var(--emerald)" }}>
                    {tx("(sesuai spec)", "(matches spec)")}
                  </span>
                ) : null}
              </span>
            </div>

            <button
              type="button"
              onClick={handleReportTrialBug}
              data-testid="trial-report-btn"
              className="w-full btn-gold py-2.5 min-h-[44px] rounded-sm text-xs font-semibold flex items-center justify-center gap-2"
            >
              {progress.trialQuestDone ? (
                <>
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  {tx("Bug Tercatat (+50 XP & +20 Gold)", "Bug Logged (+50 XP & +20 Gold)")}
                </>
              ) : (
                tx("Laporkan Anomali (+50 XP)", "Report Anomaly (+50 XP)")
              )}
            </button>

            {feedback && (
              <div
                role="status"
                className="text-xs rounded-sm p-3 leading-relaxed"
                style={{
                  backgroundColor: feedback.type === "success" ? "var(--emerald-soft)" : "var(--amber-soft)",
                  color: feedback.type === "success" ? "var(--emerald)" : "var(--amber)",
                  border: "1px solid var(--border)",
                }}
              >
                {feedback.text}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 2: ENGRAVED GUILD STATUS STRIP (NO BOXED CARD, STRUCTURAL HAIRLINES) */}
      <section
        aria-label={tx("Catatan Progres Guild", "Guild Progress Ledger")}
        className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
        style={{
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="font-rpg text-2xl font-bold pr-4"
            style={{ color: "var(--gold)", borderRight: "1px solid var(--border)" }}
          >
            Lv.{levelInfo.level}
          </div>
          <div>
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="font-rpg text-base font-bold">{equippedTitleObj.name}</span>
              <span className="font-code text-xs" style={{ color: "var(--text-muted)" }}>
                {progress.xp} / {levelInfo.nextXp} XP
              </span>
            </div>
            <div
              className="w-52 sm:w-64 h-1.5 rounded-xs overflow-hidden mt-2"
              style={{ backgroundColor: "var(--surface-elevated)" }}
            >
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${levelPercent}%`,
                  backgroundColor: "var(--gold)",
                }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-xs">
          <div>
            <div style={{ color: "var(--text-muted)" }}>Codex</div>
            <div className="font-code font-semibold text-sm mt-0.5">
              {progress.completedLessons.length}/{LESSONS.length}
            </div>
          </div>
          <div>
            <div style={{ color: "var(--text-muted)" }}>{tx("Bug Ditemukan", "Bugs Found")}</div>
            <div className="font-code font-semibold text-sm mt-0.5">{progress.foundBugs.length}/10</div>
          </div>
          <div>
            <div style={{ color: "var(--text-muted)" }}>Guild Gold</div>
            <div className="font-code font-semibold text-sm mt-0.5" style={{ color: "var(--gold)" }}>
              {progress.coins} G
            </div>
          </div>
          <Link
            href="/vault"
            className="btn-outline px-4 py-2 min-h-[40px] inline-flex items-center rounded-sm text-xs font-semibold"
          >
            {tx("Tukar Koin di Vault", "Redeem Gold in Vault")}
          </Link>
        </div>
      </section>

      {/* SECTION 3: FLAGSHIP SPOTLIGHT: BOUNTY BOARD (ASYMMETRIC EDITORIAL SPLIT) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="font-rpg text-xs font-semibold" style={{ color: "var(--gold)" }}>
            {tx("Fitur Utama", "Core Practice")}
          </div>
          <h2 className="font-rpg text-2xl sm:text-3xl font-bold leading-snug">
            Bounty Board: {tx("Uji Aplikasi Asli Melawan Spec", "Test Real Mini-Apps Against PRDs")}
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {tx(
              "Setiap kontrak menyediakan dua versi build: Sprint 1 berjalan sesuai spesifikasi sebagai pembanding, sementara Sprint 2 menyimpan lima bug nyata pada validasi, kalkulasi, dan batas BVA. Tugasmu menemukan anomali lalu menentukan Severity dan Priority yang tepat.",
              "Each contract ships with two builds: Sprint 1 follows the specification as a clean baseline, while Sprint 2 hides five real defects across validation, pricing logic, and BVA edges. Catch each defect and triage its Severity and Priority."
            )}
          </p>
          <Link
            href="/bug-hunt"
            className="inline-block text-xs font-semibold underline underline-offset-4 pt-1"
            style={{ color: "var(--gold)" }}
          >
            {tx("Lihat seluruh kontrak Bounty Board", "View all Bounty Board contracts")}
          </Link>
        </div>

        <div className="lg:col-span-7 divide-y" style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", borderColor: "var(--border)" }}>
          {bugCases.map((bc) => {
            const foundInCase = bc.bugs.filter((b) =>
              progress.foundBugs.includes(`${bc.slug}:${b.id}`)
            ).length;
            const done = foundInCase === bc.bugs.length;

            return (
              <Link
                key={bc.slug}
                href={`/bug-hunt/${bc.slug}`}
                className="group py-5 px-3 -mx-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors hover:bg-[var(--surface)]"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="font-rpg font-bold" style={{ color: "var(--gold)" }}>
                      {bc.contractNumber}
                    </span>
                    <span className="font-code text-[11px]" style={{ color: "var(--text-muted)" }}>
                      {bc.difficulty}
                    </span>
                    <span className="font-code text-[11px]" style={{ color: "var(--text-muted)" }}>
                      {bc.fakeUrl}
                    </span>
                  </div>
                  <h3 className="font-rpg text-lg font-bold group-hover:underline underline-offset-4">
                    {bc.appTitle}
                  </h3>
                  <p className="text-xs leading-relaxed max-w-xl" style={{ color: "var(--text-muted)" }}>
                    {bc.description}
                  </p>
                </div>

                <div className="shrink-0 text-left sm:text-right">
                  <div
                    className="font-code text-sm font-semibold"
                    style={{ color: done ? "var(--emerald)" : "var(--text)" }}
                  >
                    {foundInCase}/{bc.bugs.length} {tx("bug", "bugs")}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: "var(--gold)" }}>
                    {tx("Buka kontrak", "Open contract")}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: GRIMOIRE INDEX: HORIZONTAL TYPOGRAPHIC LEDGER */}
      <section className="space-y-6">
        <div className="guild-rule">
          <h2 className="font-rpg text-lg sm:text-xl font-bold whitespace-nowrap px-2">
            {tx("Jalur Belajar & Ruang Lab", "Curriculum & Practice Chambers")}
          </h2>
        </div>

        <div className="divide-y" style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", borderColor: "var(--border)" }}>
          {guildChambers.map((ch) => (
            <Link
              key={ch.href}
              href={ch.href}
              className="group py-5 px-3 -mx-3 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline transition-colors hover:bg-[var(--surface)]"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="md:col-span-1 font-rpg text-sm font-bold" style={{ color: "var(--gold)" }}>
                {ch.numeral}
              </div>
              <div className="md:col-span-3">
                <div className="font-rpg text-base font-bold group-hover:underline underline-offset-4">
                  {ch.rpg}
                </div>
                <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                  {ch.qa}
                </div>
              </div>
              <p className="md:col-span-6 text-xs sm:text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {ch.scope}
              </p>
              <div className="md:col-span-2 md:text-right font-code text-xs font-semibold" style={{ color: "var(--text)" }}>
                {ch.stat}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
