"use client";

import React, { useEffect, useState } from "react";
import {
  Coins,
  Award,
  FileText,
  Download,
  Lock,
  CheckCircle2,
  Eye,
  X,
  RotateCcw,
} from "lucide-react";
import { GUILD_TITLES, LEVEL_TABLE, QA_CHEATSHEETS, type QaCheatsheet } from "@/data/progression";
import { useProgress } from "@/context/ProgressContext";
import { useLanguage } from "@/context/LanguageContext";

const TITLE_SUBTITLES_EN: Record<string, string> = {
  apprentice_tester: "Default title for every new TestCraft Guild member.",
  keeper_of_spec: "Always verifies behavior against Acceptance Criteria, never guesses.",
  boundary_alchemist: "Master of catching off-by-one defects at min-1, min, max, and max+1.",
  crimson_bug_slayer: "Sharp defect hunter known for crystal-clear Steps to Reproduce.",
  flaky_tamer: "Conquers Explicit Waits and rock-solid locators in the Automation Lab.",
  archmage_of_quality: "Highest guild honor for all-around Manual, API, and Automation QA.",
};

const SHEET_DESC_EN: Record<string, { title: string; description: string }> = {
  "bug-report-jira-template": {
    title: "Jira / Linear Standard Bug Report Template",
    description:
      "Ready-to-use bug report format so developers can reproduce issues immediately without back-and-forth.",
  },
  "test-case-csv-template": {
    title: "Import-Ready Test Case Template (CSV / Sheets)",
    description:
      "Structured CSV test case columns (Positive, Negative, Boundary) ready for Excel or Google Sheets.",
  },
  "bva-ep-istqb-cheatsheet": {
    title: "ISTQB Test Design Cheatsheet (BVA, EP, Decision Table)",
    description:
      "Quick-reference 2-point & 3-point BVA formulas and EP partitioning rules for interviews and ISTQB CTFL 4.0.",
  },
  "playwright-locator-cheatsheet": {
    title: "Playwright Locator & Anti-Flaky Wait Cheatsheet",
    description:
      "Modern Playwright locator priority, auto-retrying assertions, Shadow DOM, Iframe, and API snippets.",
  },
};

export default function GuildVaultPage() {
  const { lang, tx } = useLanguage();
  const {
    progress,
    levelInfo,
    levelPercent,
    equippedTitleObj,
    buyTitle,
    equipTitle,
    buyCheatsheet,
    resetLocalProgress,
  } = useProgress();

  const [tab, setTab] = useState<"titles" | "cheatsheets">("titles");
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [previewSheet, setPreviewSheet] = useState<QaCheatsheet | null>(null);

  useEffect(() => {
    if (!previewSheet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewSheet(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previewSheet]);

  const handleDownload = (sheet: QaCheatsheet) => {
    const mime = sheet.filename.endsWith(".csv") ? "text/csv;charset=utf-8" : "text/markdown;charset=utf-8";
    const blob = new Blob([sheet.content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = sheet.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <section className="rpg-card rpg-card-ornate rounded-lg p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="text-xs uppercase tracking-widest font-rpg" style={{ color: "var(--gold)" }}>
            {tx("Guild Vault & Profil Tester", "Guild Vault & Tester Profile")}
          </div>
          <h1 className="font-rpg text-2xl sm:text-3xl font-bold flex flex-wrap items-center gap-2.5">
            <span>Lv.{levelInfo.level}</span>
            <span style={{ color: "var(--gold)" }}>{equippedTitleObj.name}</span>
          </h1>
          <p className="text-xs sm:text-sm max-w-xl" style={{ color: "var(--text-muted)" }}>
            {tx(
              "Setiap naik level kamu otomatis mendapat Guild Gold (Koin). Tukarkan koinmu untuk membuka Gelar Profil dan Cheatsheet / Template QA siap download!",
              "Every level-up automatically awards Guild Gold (Coins). Redeem your coins for Profile Titles and downloadable QA Cheatsheets & Templates!"
            )}
          </p>

          <div className="flex items-center gap-3 pt-1">
            <div className="w-56 h-2 rounded-full overflow-hidden" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}>
              <div
                className="h-full"
                style={{
                  width: `${levelPercent}%`,
                  backgroundColor: "var(--gold)",
                }}
              />
            </div>
            <span className="font-code text-xs" style={{ color: "var(--text-muted)" }}>
              {progress.xp} / {levelInfo.nextXp} XP
            </span>
          </div>
        </div>

        <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
          <div
            className="px-4 py-3 rounded-lg flex items-center gap-3"
            style={{ backgroundColor: "var(--gold-soft)", border: "1px solid var(--border-gold)" }}
          >
            <Coins className="w-6 h-6" style={{ color: "var(--gold)" }} />
            <div>
              <div className="text-[11px] uppercase font-code" style={{ color: "var(--text-muted)" }}>
                {tx("Saldo Guild Gold", "Guild Gold Balance")}
              </div>
              <div className="font-code text-xl font-bold leading-none mt-0.5" style={{ color: "var(--gold)" }}>
                {progress.coins} Gold
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  tx(
                    "Reset seluruh progress lokal (XP, Koin, Bug ditemukan)?",
                    "Reset all local progress (XP, Coins, Bugs found)?"
                  )
                )
              ) {
                resetLocalProgress();
              }
            }}
            className="text-[11px] inline-flex items-center gap-1 cursor-pointer hover:underline"
            style={{ color: "var(--text-muted)" }}
          >
            <RotateCcw className="w-3 h-3" />
            {tx("Reset Progress Lokal", "Reset Local Progress")}
          </button>
        </div>
      </section>

      <section className="rpg-card rounded-lg p-5 space-y-3">
        <div className="text-xs font-rpg font-bold uppercase tracking-wider" style={{ color: "var(--gold)" }}>
          {tx("Hadiah Guild Gold Setiap Naik Level", "Guild Gold Rewards Per Level-Up")}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-xs">
          {LEVEL_TABLE.map((lvl) => {
            const reached = levelInfo.level >= lvl.level;
            return (
              <div
                key={lvl.level}
                className="rounded p-2.5 text-center space-y-1"
                style={{
                  backgroundColor: reached ? "var(--gold-soft)" : "var(--bg)",
                  border: `1px solid ${reached ? "var(--border-gold)" : "var(--border)"}`,
                }}
              >
                <div className="font-rpg font-bold" style={{ color: reached ? "var(--gold)" : "var(--text-muted)" }}>
                  Lv.{lvl.level}
                </div>
                <div className="text-[10px] truncate" style={{ color: "var(--text-muted)" }}>
                  {lvl.minXp} XP
                </div>
                <div className="font-code text-[11px] font-semibold" style={{ color: reached ? "var(--emerald)" : "var(--gold)" }}>
                  {lvl.coinRewardOnReach > 0 ? `+${lvl.coinRewardOnReach} G` : "Start"}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex p-1 rounded-md text-xs"
          style={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <button
            type="button"
            onClick={() => {
              setTab("titles");
              setNotice(null);
            }}
            data-testid="vault-tab-titles"
            className="px-4 py-2 rounded font-semibold cursor-pointer inline-flex items-center gap-1.5"
            style={{
              backgroundColor: tab === "titles" ? "var(--gold-soft)" : "transparent",
              color: tab === "titles" ? "var(--gold)" : "var(--text-muted)",
            }}
          >
            <Award className="w-4 h-4" />
            {tx("Gelar Profil", "Profile Titles")} ({progress.unlockedTitles.length}/{GUILD_TITLES.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("cheatsheets");
              setNotice(null);
            }}
            data-testid="vault-tab-cheatsheets"
            className="px-4 py-2 rounded font-semibold cursor-pointer inline-flex items-center gap-1.5"
            style={{
              backgroundColor: tab === "cheatsheets" ? "var(--gold-soft)" : "transparent",
              color: tab === "cheatsheets" ? "var(--gold)" : "var(--text-muted)",
            }}
          >
            <FileText className="w-4 h-4" />
            {tx("Cheatsheet & Template QA", "QA Cheatsheets & Templates")} ({progress.unlockedCheatsheets.length}/{QA_CHEATSHEETS.length})
          </button>
        </div>

        {notice && (
          <div
            className="text-xs px-3 py-1.5 rounded"
            style={{
              backgroundColor: notice.ok ? "var(--emerald-soft)" : "var(--crimson-soft)",
              color: notice.ok ? "var(--emerald)" : "var(--crimson)",
            }}
          >
            {notice.text}
          </div>
        )}
      </div>

      {tab === "titles" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GUILD_TITLES.map((title) => {
            const owned = progress.unlockedTitles.includes(title.id);
            const equipped = progress.equippedTitle === title.id;
            const levelMet = levelInfo.level >= title.minLevel;

            return (
              <div
                key={title.id}
                className="rpg-card rounded-lg p-5 flex flex-col justify-between gap-4"
                style={{ borderColor: equipped ? "var(--gold)" : "var(--border)" }}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className="font-code text-[11px] px-2 py-0.5 rounded"
                      style={{ backgroundColor: "var(--surface-elevated)", color: "var(--text-muted)" }}
                    >
                      Min. Lv.{title.minLevel}
                    </span>
                    {equipped ? (
                      <span className="font-semibold inline-flex items-center gap-1" style={{ color: "var(--emerald)" }}>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {tx("Terpasang", "Equipped")}
                      </span>
                    ) : owned ? (
                      <span style={{ color: "var(--gold)" }}>{tx("Dimiliki", "Owned")}</span>
                    ) : (
                      <span className="font-code font-bold inline-flex items-center gap-1" style={{ color: "var(--gold)" }}>
                        <Coins className="w-3.5 h-3.5" />
                        {title.cost} Gold
                      </span>
                    )}
                  </div>

                  <h2 className="font-rpg text-lg font-bold" style={{ color: "var(--gold)" }}>
                    {title.name}
                  </h2>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {lang === "en" ? TITLE_SUBTITLES_EN[title.id] ?? title.subtitle : title.subtitle}
                  </p>
                </div>

                <div>
                  {equipped ? (
                    <button
                      type="button"
                      disabled
                      className="w-full py-2 rounded text-xs font-semibold opacity-70"
                      style={{ backgroundColor: "var(--emerald-soft)", color: "var(--emerald)" }}
                    >
                      {tx("Sedang Dipakai di Profil", "Equipped on Profile")}
                    </button>
                  ) : owned ? (
                    <button
                      type="button"
                      onClick={() => equipTitle(title.id)}
                      className="w-full btn-outline py-2 rounded text-xs font-semibold cursor-pointer"
                    >
                      {tx("Pasang Gelar Ini", "Equip Title")}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        const res = buyTitle(title.id);
                        setNotice({ ok: res.ok, text: res.message });
                      }}
                      className="w-full btn-gold py-2 rounded text-xs font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5"
                    >
                      {!levelMet && <Lock className="w-3.5 h-3.5" />}
                      {tx(`Tukar ${title.cost} Gold`, `Redeem ${title.cost} Gold`)}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === "cheatsheets" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {QA_CHEATSHEETS.map((sheet) => {
            const unlocked = progress.unlockedCheatsheets.includes(sheet.id);
            const enSheet = SHEET_DESC_EN[sheet.id];
            const displayTitle = lang === "en" && enSheet ? enSheet.title : sheet.title;
            const displayDesc = lang === "en" && enSheet ? enSheet.description : sheet.description;

            return (
              <div key={sheet.id} className="rpg-card rpg-card-ornate rounded-lg p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className="font-code text-[11px] px-2 py-0.5 rounded"
                      style={{ backgroundColor: "var(--arcane-soft)", color: "var(--arcane)" }}
                    >
                      {sheet.category} · {sheet.format}
                    </span>
                    {unlocked ? (
                      <span className="inline-flex items-center gap-1 font-semibold" style={{ color: "var(--emerald)" }}>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {tx("Terbuka", "Unlocked")}
                      </span>
                    ) : (
                      <span className="font-code font-bold inline-flex items-center gap-1" style={{ color: "var(--gold)" }}>
                        <Coins className="w-3.5 h-3.5" />
                        {sheet.cost} Gold
                      </span>
                    )}
                  </div>

                  <div>
                    <h2 className="font-rpg text-lg font-bold">{displayTitle}</h2>
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {displayDesc}
                    </p>
                  </div>

                  <ul className="space-y-1 text-xs" style={{ color: "var(--text-muted)" }}>
                    {sheet.previewPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: "var(--gold)" }} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-2 pt-2" style={{ borderTop: "1px solid var(--border)" }}>
                  {unlocked ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setPreviewSheet(sheet)}
                        className="flex-1 btn-outline py-2 rounded text-xs font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        {tx("Baca Langsung", "Read Now")}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownload(sheet)}
                        className="flex-1 btn-gold py-2 rounded text-xs font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        const res = buyCheatsheet(sheet.id);
                        setNotice({ ok: res.ok, text: res.message });
                      }}
                      className="w-full btn-gold py-2.5 rounded text-xs font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      {tx(`Buka dengan ${sheet.cost} Guild Gold`, `Unlock for ${sheet.cost} Guild Gold`)}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {previewSheet && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(5, 6, 8, 0.78)" }}
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewSheet(null);
          }}
        >
          <div className="rpg-card rpg-card-ornate w-full max-w-2xl max-h-[85vh] rounded-lg flex flex-col overflow-hidden">
            <div
              className="px-5 py-3.5 flex items-center justify-between gap-3"
              style={{ backgroundColor: "var(--surface-elevated)", borderBottom: "1px solid var(--border)" }}
            >
              <div>
                <div className="font-rpg text-base font-bold" style={{ color: "var(--gold)" }}>
                  {lang === "en" && SHEET_DESC_EN[previewSheet.id]
                    ? SHEET_DESC_EN[previewSheet.id].title
                    : previewSheet.title}
                </div>
                <div className="font-code text-[11px]" style={{ color: "var(--text-muted)" }}>
                  {previewSheet.filename}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDownload(previewSheet)}
                  className="btn-gold px-3 py-1.5 rounded text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewSheet(null)}
                  aria-label={tx("Tutup pembaca cheatsheet", "Close cheatsheet reader")}
                  className="p-1.5 rounded cursor-pointer"
                  style={{ color: "var(--text-muted)" }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <pre
              className="p-5 font-code text-xs overflow-y-auto whitespace-pre-wrap leading-relaxed"
              style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
            >
              {previewSheet.content}
            </pre>
          </div>
        </div>
      )}
    </main>
  );
}
