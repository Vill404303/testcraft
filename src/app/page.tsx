"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  Bug,
  Radio,
  Cpu,
  ScrollText,
  Sparkles,
  CheckCircle2,
  Coins,
  Award,
} from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { useLanguage } from "@/context/LanguageContext";
import { LESSONS } from "@/data/lessons";

export default function HomePage() {
  const { tx } = useLanguage();
  const { progress, levelInfo, levelPercent, equippedTitleObj, completeTrialQuest } = useProgress();
  const [trialPrice, setTrialPrice] = useState<string>("50");
  const [calcValue, setCalcValue] = useState<number>(50);
  const [feedback, setFeedback] = useState<{ type: "hint" | "success"; text: string } | null>(null);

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
          "Coba uji dengan angka di bawah 100 Gold (misal 50 atau 99 — teknik Boundary Value!), lalu klik Hitung untuk membuktikan bug diskonnya.",
          "Try testing a value below 100 Gold (such as 50 or 99 — Boundary Value Analysis!), then click Calculate to prove the discount bug."
        ),
      });
      return;
    }
    const newlyDone = completeTrialQuest();
    setFeedback({
      type: "success",
      text: newlyDone
        ? tx(
            "Anomali terkonfirmasi! Kamu baru saja mempraktikkan Boundary Value Analysis & menemukan Logic Bug. (+50 XP & +20 Gold tersimpan otomatis!)",
            "Anomaly confirmed! You just applied Boundary Value Analysis and caught a Logic Bug. (+50 XP & +20 Gold saved automatically!)"
          )
        : tx(
            "Trial Quest sudah selesai! Lanjutkan perjalananmu di Codex atau Bounty Board untuk mengumpulkan lebih banyak XP & Guild Gold.",
            "Trial Quest already completed! Continue in the Codex or Bounty Board to earn more XP & Guild Gold."
          ),
    });
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* HERO SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs"
            style={{
              backgroundColor: "var(--arcane-soft)",
              border: "1px solid rgba(91,154,139,0.35)",
              color: "var(--arcane)",
            }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {tx(
                "Gratis · Tanpa Wajib Login · Progress Tiap Pengguna Tersimpan Otomatis",
                "Free · No Login Required · Personal Progress Saved Automatically"
              )}
            </span>
          </div>

          <h1 className="font-rpg text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight">
            {tx("Tempa Keahlian ", "Forge Your ")}
            <span style={{ color: "var(--gold)" }}>Quality Assurance</span>
            {tx(" Lewat Misi Praktik Nyata", " Craft Through Real Hands-On Quests")}
          </h1>

          <p className="text-sm sm:text-base leading-relaxed max-w-xl" style={{ color: "var(--text-muted)" }}>
            {tx(
              "Pelajari kurikulum standar ISTQB CTFL 4.0 dan praktikkan langsung: racik data uji BVA/EP, buru bug tersembunyi berbasis Spec/PRD, tembak REST API asli, hingga kuasai locator Playwright—sambil kumpulkan XP, Level, dan Guild Gold.",
              "Master the ISTQB CTFL 4.0 curriculum through live practice: design BVA/EP test data, hunt hidden bugs against real PRDs, test live REST APIs, and conquer Playwright locators—while earning XP, Levels, and Guild Gold."
            )}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/learn"
              data-testid="cta-start-learn"
              className="btn-gold px-5 py-2.5 rounded text-sm font-semibold flex items-center gap-2"
            >
              {tx("Mulai Jalur Belajar", "Start Learning Path")}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/bug-hunt"
              data-testid="cta-bug-hunt"
              className="btn-outline px-5 py-2.5 rounded text-sm font-medium flex items-center gap-2"
            >
              <Bug className="w-4 h-4" style={{ color: "var(--crimson)" }} />
              {tx("Langsung ke Bug Hunt", "Jump to Bug Hunt")}
            </Link>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs" style={{ color: "var(--text-muted)" }}>
            <div className="flex items-center gap-2">
              <span className="font-code font-semibold" style={{ color: "var(--gold)" }}>
                {tx("5 Modul", "5 Modules")}
              </span>
              <span>Manual → API → Automation</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-code font-semibold" style={{ color: "var(--arcane)" }}>
                Level → Gold
              </span>
              <span>{tx("Tukar Gelar & Cheatsheet QA", "Redeem Titles & QA Cheatsheets")}</span>
            </div>
          </div>
        </div>

        {/* INTERACTIVE 10-SECOND TRIAL QUEST */}
        <div className="lg:col-span-5">
          <div className="rpg-card rpg-card-ornate rounded-lg p-5 space-y-4" data-testid="trial-quest-card">
            <div
              className="flex items-center justify-between gap-2 pb-3"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <div>
                <div className="text-[11px] uppercase tracking-widest font-rpg" style={{ color: "var(--gold)" }}>
                  {tx("Trial Quest · Uji Coba 10 Detik", "Trial Quest · 10-Second Challenge")}
                </div>
                <h2 className="text-sm font-semibold mt-0.5">
                  {tx("Temukan 1 Bug di Kalkulator Potion", "Find 1 Bug in the Potion Calculator")}
                </h2>
              </div>
              <span
                className="font-code text-[11px] px-2 py-0.5 rounded shrink-0"
                style={{
                  backgroundColor: progress.trialQuestDone ? "var(--emerald-soft)" : "var(--amber-soft)",
                  color: progress.trialQuestDone ? "var(--emerald)" : "var(--amber)",
                  border: "1px solid var(--border)",
                }}
              >
                {progress.trialQuestDone ? "1 / 1 FOUND" : "0 / 1 BUG"}
              </span>
            </div>

            <div
              className="rounded p-3 text-xs space-y-1"
              style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
            >
              <div className="font-semibold flex items-center gap-1.5" style={{ color: "var(--gold)" }}>
                <ScrollText className="w-3.5 h-3.5" />
                Spec / Acceptance Criteria:
              </div>
              <p style={{ color: "var(--text-muted)" }}>
                {tx(
                  "Diskon 10% hanya berlaku jika total belanja minimal 100 Gold. Di bawah 100 Gold, harga tetap utuh.",
                  "10% discount only applies when the total order is at least 100 Gold. Below 100 Gold, no discount may apply."
                )}
              </p>
            </div>

            <form onSubmit={handleCalculate} className="flex gap-2">
              <div className="flex-1">
                <label htmlFor="trial-price" className="block text-[11px] mb-1" style={{ color: "var(--text-muted)" }}>
                  {tx("Input Total Belanja (Gold)", "Order Amount (Gold)")}
                </label>
                <input
                  id="trial-price"
                  data-testid="trial-price-input"
                  type="number"
                  min={0}
                  value={trialPrice}
                  onChange={(e) => setTrialPrice(e.target.value)}
                  className="w-full px-3 py-2 rounded text-sm font-code"
                  style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  data-testid="trial-calc-btn"
                  className="btn-outline px-4 py-2 rounded text-xs font-semibold cursor-pointer h-[38px]"
                >
                  {tx("Hitung", "Calculate")}
                </button>
              </div>
            </form>

            <div
              className="flex items-center justify-between px-3 py-2.5 rounded text-xs"
              style={{ backgroundColor: "var(--surface-elevated)", border: "1px solid var(--border)" }}
            >
              <span style={{ color: "var(--text-muted)" }}>{tx("Hasil Sistem (Actual):", "System Output (Actual):")}</span>
              <span className="font-code font-bold text-sm" data-testid="trial-result">
                {discountedPrice} Gold{" "}
                {isBugTriggered ? (
                  <span className="text-[11px] font-normal" style={{ color: "var(--crimson)" }}>
                    {tx("(Diskon 10% tetap aktif!)", "(10% discount still applied!)")}
                  </span>
                ) : calcValue >= 100 ? (
                  <span className="text-[11px] font-normal" style={{ color: "var(--emerald)" }}>
                    {tx("(Sesuai spec)", "(Matches spec)")}
                  </span>
                ) : null}
              </span>
            </div>

            <button
              type="button"
              onClick={handleReportTrialBug}
              data-testid="trial-report-btn"
              className="w-full btn-gold py-2.5 rounded text-xs font-semibold cursor-pointer flex items-center justify-center gap-2"
            >
              {progress.trialQuestDone ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  {tx("Bug Tercatat (+50 XP & +20 Gold)", "Bug Logged (+50 XP & +20 Gold)")}
                </>
              ) : (
                tx("Laporkan Anomali sebagai Bug (+50 XP)", "Report Anomaly as Bug (+50 XP)")
              )}
            </button>

            {feedback && (
              <div
                className="text-xs rounded p-2.5 leading-relaxed"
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

      {/* LIVE PROGRESS SUMMARY BAR */}
      <section className="rpg-card rounded-lg p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-lg flex flex-col items-center justify-center shrink-0"
            style={{ backgroundColor: "var(--gold-soft)", border: "1px solid var(--border-gold)" }}
          >
            <span className="text-[10px] uppercase font-code" style={{ color: "var(--text-muted)" }}>Lv</span>
            <span className="font-rpg text-lg font-bold leading-none" style={{ color: "var(--gold)" }}>
              {levelInfo.level}
            </span>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-rpg text-base font-bold">{equippedTitleObj.name}</span>
              <span
                className="font-code text-[11px] px-2 py-0.5 rounded"
                style={{ backgroundColor: "var(--surface-elevated)", color: "var(--text-muted)" }}
              >
                {progress.xp} / {levelInfo.nextXp} XP
              </span>
            </div>
            <div
              className="w-56 sm:w-72 h-2 rounded-full overflow-hidden mt-2"
              style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
            >
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${levelPercent}%`,
                  background: "linear-gradient(90deg, var(--arcane), var(--gold))",
                }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <BookOpen className="w-4 h-4" style={{ color: "var(--gold)" }} />
            <span>
              <strong>{progress.completedLessons.length}/{LESSONS.length}</strong> Codex
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bug className="w-4 h-4" style={{ color: "var(--crimson)" }} />
            <span>
              <strong>{progress.foundBugs.length}/10</strong> {tx("Bug", "Bugs")}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Coins className="w-4 h-4" style={{ color: "var(--gold)" }} />
            <span>
              <strong>{progress.coins}</strong> Gold
            </span>
          </div>
          <Link
            href="/vault"
            className="btn-outline px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5"
          >
            <Award className="w-3.5 h-3.5" style={{ color: "var(--gold)" }} />
            {tx("Buka Guild Vault", "Open Guild Vault")}
          </Link>
        </div>
      </section>

      {/* SKYRIM-STYLE HAIRLINE DIVIDER */}
      <div className="rpg-divider text-xs">
        <span className="w-2 h-2 rotate-45 inline-block" style={{ backgroundColor: "var(--gold)" }} />
      </div>

      {/* 5 PILLARS BENTO GRID */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="text-xs uppercase tracking-widest font-rpg" style={{ color: "var(--gold)" }}>
              {tx("Ruang Latihan Guild TestCraft", "TestCraft Guild Chambers")}
            </div>
            <h2 className="font-rpg text-2xl font-bold mt-0.5">
              {tx("5 Pilar Belajar & Praktik QA", "5 Pillars of QA Learning & Practice")}
            </h2>
          </div>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            {tx(
              "Urutan direkomendasikan: Codex → Alchemy BVA/EP → Bounty Bug Hunt → API Relay → Automation Foundry.",
              "Recommended path: Codex → Alchemy BVA/EP → Bounty Bug Hunt → API Relay → Automation Foundry."
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* 1. Codex */}
          <Link href="/learn" className="rpg-card rpg-card-hover rounded-lg p-5 space-y-3 block">
            <div className="flex items-center justify-between">
              <span className="font-code text-[11px] px-2 py-0.5 rounded" style={{ backgroundColor: "var(--gold-soft)", color: "var(--gold)" }}>
                01 · CODEX
              </span>
              <span className="font-code text-[11px]" style={{ color: "var(--emerald)" }}>
                {progress.completedLessons.length}/{LESSONS.length} {tx("Bab", "Tomes")}
              </span>
            </div>
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--gold)" }} strokeWidth={1.75} />
              <div>
                <h3 className="font-rpg text-base font-bold">Tomes of QA</h3>
                <div className="text-xs mt-0.5" style={{ color: "var(--gold)" }}>
                  {tx("Materi Standar ISTQB & Mini Kuis", "ISTQB Core Lessons & Mini Quizzes")}
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {tx(
                "7 prinsip testing, STLC, BVA/EP, Defect Lifecycle, Severity vs Priority, hingga dasar API & Playwright.",
                "7 testing principles, STLC, BVA/EP, Defect Lifecycle, Severity vs Priority, plus API & Playwright basics."
              )}
            </p>
          </Link>

          {/* 2. Alchemy Forge */}
          <Link href="/test-design" className="rpg-card rpg-card-hover rounded-lg p-5 space-y-3 block">
            <div className="flex items-center justify-between">
              <span className="font-code text-[11px] px-2 py-0.5 rounded" style={{ backgroundColor: "var(--arcane-soft)", color: "var(--arcane)" }}>
                02 · ALCHEMY
              </span>
              <span className="font-code text-[11px]" style={{ color: "var(--arcane)" }}>
                {progress.completedBvaLabs.length}/3 {tx("Lab", "Labs")}
              </span>
            </div>
            <div className="flex items-start gap-3">
              <FlaskConical className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--arcane)" }} strokeWidth={1.75} />
              <div>
                <h3 className="font-rpg text-base font-bold">Alchemy Forge</h3>
                <div className="text-xs mt-0.5" style={{ color: "var(--arcane)" }}>
                  Test Design Studio (BVA &amp; EP)
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {tx(
                "Latihan meracik input uji titik batas & partisi ekuivalensi dengan evaluasi otomatis persentase coverage.",
                "Craft optimal boundary values & equivalence partitions with live automated coverage scoring."
              )}
            </p>
          </Link>

          {/* 3. Bounty Board */}
          <Link href="/bug-hunt" className="rpg-card rpg-card-ornate rpg-card-hover rounded-lg p-5 space-y-3 block">
            <div className="flex items-center justify-between">
              <span className="font-code text-[11px] px-2 py-0.5 rounded" style={{ backgroundColor: "var(--crimson-soft)", color: "var(--crimson)" }}>
                03 · BOUNTY
              </span>
              <span className="font-code text-[11px]" style={{ color: "var(--amber)" }}>
                {progress.foundBugs.length}/10 {tx("Bug", "Bugs")}
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Bug className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--crimson)" }} strokeWidth={1.75} />
              <div>
                <h3 className="font-rpg text-base font-bold">Bounty Board</h3>
                <div className="text-xs mt-0.5" style={{ color: "var(--crimson)" }}>
                  Bug Hunting Arena (Sprint 1 vs 2)
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {tx(
                "Uji mini-app realistis berdasar Spec/PRD, temukan bug tersembunyi, dan tulis Bug Report dengan penilaian triage.",
                "Test realistic mini-apps against PRDs, uncover hidden bugs, and log structured bug reports with triage grading."
              )}
            </p>
          </Link>

          {/* 4. Arcane Relay */}
          <Link href="/api-lab" className="rpg-card rpg-card-hover rounded-lg p-5 space-y-3 block">
            <div className="flex items-center justify-between">
              <span className="font-code text-[11px] px-2 py-0.5 rounded" style={{ backgroundColor: "var(--sapphire-soft)", color: "var(--sapphire)" }}>
                04 · RELAY
              </span>
              <span className="font-code text-[11px]" style={{ color: "var(--sapphire)" }}>
                {progress.completedApiMissions.length}/4 {tx("Misi", "Missions")}
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Radio className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--sapphire)" }} strokeWidth={1.75} />
              <div>
                <h3 className="font-rpg text-base font-bold">Arcane Relay</h3>
                <div className="text-xs mt-0.5" style={{ color: "var(--sapphire)" }}>
                  Real REST API Sandbox
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {tx(
                "Endpoint REST API nyata (/api/sandbox/*) yang bisa diuji lewat client di web maupun langsung dari Postman & Playwright.",
                "Live REST API endpoints (/api/sandbox/*) ready to test in-browser or directly from Postman & Playwright."
              )}
            </p>
          </Link>

          {/* 5. Golem Foundry */}
          <Link href="/automation-lab" className="rpg-card rpg-card-hover rounded-lg p-5 space-y-3 md:col-span-2 block">
            <div className="flex items-center justify-between">
              <span className="font-code text-[11px] px-2 py-0.5 rounded" style={{ backgroundColor: "var(--gold-soft)", color: "var(--gold)" }}>
                05 · FOUNDRY
              </span>
              <span className="font-code text-[11px]" style={{ color: "var(--emerald)" }}>
                {progress.completedAutomation.length}/6 {tx("Skenario", "Challenges")} · Playwright / Cypress / Selenium
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Cpu className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--gold)" }} strokeWidth={1.75} />
              <div>
                <h3 className="font-rpg text-base font-bold">Golem Foundry</h3>
                <div className="text-xs mt-0.5" style={{ color: "var(--gold)" }}>
                  Automation Practice Lab (Easy &amp; Hard Mode)
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {tx(
                "Arena komponen sulit untuk latihan automation: Dynamic ID, AJAX Delayed Element, Flaky Button, Overlapped Layer, Shadow DOM, dan Nested Iframe — lengkap dengan toggle atribut data-testid & snippet locator Playwright.",
                "Practice tricky real-world automation obstacles: Dynamic ID, AJAX Delays, Flaky Buttons, Overlapped Layers, Shadow DOM, and Nested Iframes — complete with data-testid toggles & Playwright snippets."
              )}
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}
