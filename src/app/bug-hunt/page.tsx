"use client";

import React from "react";
import Link from "next/link";
import { Bug, ArrowRight, CheckCircle2, ScrollText, ShieldAlert } from "lucide-react";
import { getBugCases } from "@/data/bugCases";
import { useProgress } from "@/context/ProgressContext";
import { useLanguage } from "@/context/LanguageContext";

export default function BugHuntIndexPage() {
  const { lang, tx } = useLanguage();
  const { progress } = useProgress();
  const bugCases = getBugCases(lang);
  const totalBugs = bugCases.reduce((acc, c) => acc + c.bugs.length, 0);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest font-rpg" style={{ color: "var(--crimson)" }}>
            03 · Bounty Board — Bug Hunting Arena
          </div>
          <h1 className="font-rpg text-2xl sm:text-3xl font-bold mt-1">
            {tx("Kontrak Perburuan Bug & Regression Testing", "Bug Hunting Contracts & Regression Testing")}
          </h1>
          <p className="text-sm mt-1.5 max-w-2xl" style={{ color: "var(--text-muted)" }}>
            {tx(
              "Setiap kontrak memiliki Sprint 1 (Clean) untuk baseline dan Sprint 2 (Buggy) yang ditanami 5 bug tersembunyi. Baca Spec/PRD, temukan anomalinya, dan tulis Bug Report!",
              "Each contract includes Sprint 1 (Clean) as baseline and Sprint 2 (Buggy) with 5 planted defects. Read the Spec/PRD, hunt the anomalies, and file your Bug Report!"
            )}
          </p>
        </div>

        <div className="rpg-card rounded-lg px-4 py-3 text-xs shrink-0">
          <div style={{ color: "var(--text-muted)" }}>{tx("Total Bug Ditemukan", "Total Bugs Found")}</div>
          <div className="font-code text-base font-bold mt-0.5" style={{ color: "var(--crimson)" }}>
            {progress.foundBugs.length} / {totalBugs} {tx("Bug", "Bugs")}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="rpg-card rounded-lg p-4 flex items-start gap-3">
          <ScrollText className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--gold)" }} />
          <div>
            <div className="font-semibold">{tx("1. Baca Spec / PRD", "1. Read the Spec / PRD")}</div>
            <p className="mt-0.5" style={{ color: "var(--text-muted)" }}>
              {tx(
                "Bug adalah ketidaksesuaian antara perilaku aplikasi nyata dengan dokumen spesifikasi.",
                "A bug is a mismatch between actual software behavior and its specification."
              )}
            </p>
          </div>
        </div>
        <div className="rpg-card rounded-lg p-4 flex items-start gap-3">
          <Bug className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--crimson)" }} />
          <div>
            <div className="font-semibold">{tx("2. Uji Sprint 2 (Buggy)", "2. Test Sprint 2 (Buggy)")}</div>
            <p className="mt-0.5" style={{ color: "var(--text-muted)" }}>
              {tx(
                "Gunakan Negative Testing & Boundary Value untuk memicu perilaku menyimpang.",
                "Apply Negative Testing and Boundary Values to trigger faulty behavior."
              )}
            </p>
          </div>
        </div>
        <div className="rpg-card rounded-lg p-4 flex items-start gap-3">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--arcane)" }} />
          <div>
            <div className="font-semibold">{tx("3. Tulis & Triage Report", "3. File & Triage Report")}</div>
            <p className="mt-0.5" style={{ color: "var(--text-muted)" }}>
              {tx(
                "Pilih Severity & Priority yang tepat untuk bonus Guild Gold + contoh laporan Senior QA!",
                "Pick accurate Severity & Priority for bonus Guild Gold + Senior QA report examples!"
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {bugCases.map((bc) => {
          const foundInCase = bc.bugs.filter((b) =>
            progress.foundBugs.includes(`${bc.slug}:${b.id}`)
          ).length;
          const allDone = foundInCase === bc.bugs.length;

          return (
            <Link
              key={bc.slug}
              href={`/bug-hunt/${bc.slug}`}
              data-testid={`bounty-card-${bc.slug}`}
              className="rpg-card rpg-card-ornate rpg-card-hover rounded-lg p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className="font-rpg font-bold px-2 py-0.5 rounded"
                    style={{ backgroundColor: "var(--gold-soft)", color: "var(--gold)" }}
                  >
                    {bc.contractNumber}
                  </span>
                  <span
                    className="font-code text-[11px] px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: bc.difficulty === "NOVICE" ? "var(--arcane-soft)" : "var(--amber-soft)",
                      color: bc.difficulty === "NOVICE" ? "var(--arcane)" : "var(--amber)",
                    }}
                  >
                    {bc.difficulty}
                  </span>
                </div>

                <div>
                  <h2 className="font-rpg text-xl font-bold">{bc.rpgTitle}</h2>
                  <div className="text-xs font-medium mt-0.5" style={{ color: "var(--gold)" }}>
                    {bc.appTitle}
                  </div>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {bc.description}
                </p>

                <div className="font-code text-[11px] px-2.5 py-1.5 rounded inline-block" style={{ backgroundColor: "var(--bg)", color: "var(--text-muted)" }}>
                  Target: {bc.fakeUrl}
                </div>
              </div>

              <div
                className="pt-4 flex items-center justify-between gap-3"
                style={{ borderTop: "1px solid var(--border)" }}
              >
                <div className="flex items-center gap-2 text-xs">
                  {allDone ? (
                    <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: "var(--emerald)" }}>
                      <CheckCircle2 className="w-4 h-4" />
                      {tx(`Semua ${bc.bugs.length} Bug Tertangkap!`, `All ${bc.bugs.length} Bugs Caught!`)}
                    </span>
                  ) : (
                    <span className="font-code font-semibold" style={{ color: "var(--crimson)" }}>
                      {foundInCase} / {bc.bugs.length} {tx("Bug Ditemukan", "Bugs Found")}
                    </span>
                  )}
                </div>

                <span className="btn-gold px-4 py-2 rounded text-xs font-semibold inline-flex items-center gap-1.5">
                  {tx("Buka Arena", "Enter Arena")}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
