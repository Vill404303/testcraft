"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Bug,
  CheckCircle2,
  AlertTriangle,
  ScrollText,
  Lightbulb,
  Send,
  FileCode2,
} from "lucide-react";
import { getBugCaseBySlug, type Priority, type Severity } from "@/data/bugCases";
import { useProgress } from "@/context/ProgressContext";
import { useLanguage } from "@/context/LanguageContext";
import { RegistrationSandbox } from "@/components/bug-hunt/RegistrationSandbox";
import { EcommerceSandbox } from "@/components/bug-hunt/EcommerceSandbox";

interface EvaluationResult {
  matched: boolean;
  alreadyFound?: boolean;
  triageScore?: number;
  triageFeedback?: string;
  rootCause?: string;
  idealReport?: string;
  message: string;
}

export default function BugHuntArenaPage() {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug : "";
  const { lang, tx } = useLanguage();
  const bugCase = getBugCaseBySlug(slug, lang);
  const { progress, recordBugFound } = useProgress();

  const [sprint, setSprint] = useState<1 | 2>(2);
  const [leftTab, setLeftTab] = useState<"app" | "spec">("app");
  const [rightTab, setRightTab] = useState<"report" | "found" | "hints">("report");

  const [selectedAreaId, setSelectedAreaId] = useState<string>(bugCase?.areas[0]?.id ?? "");
  const [selectedSymptomKey, setSelectedSymptomKey] = useState<string>("");
  const [severity, setSeverity] = useState<Severity>("Major");
  const [priority, setPriority] = useState<Priority>("High");
  const [bugTitle, setBugTitle] = useState<string>("");
  const [stepsAndNotes, setStepsAndNotes] = useState<string>("");
  const [evalResult, setEvalResult] = useState<EvaluationResult | null>(null);
  const [revealedHints, setRevealedHints] = useState<Record<string, number>>({});

  const symptomOptions = useMemo(() => {
    if (!bugCase) return [];
    const realOpts = bugCase.bugs
      .filter((b) => b.areaId === selectedAreaId)
      .map((b) => ({ key: b.id, label: b.symptomOption, isReal: true }));
    const distractors = bugCase.distractorSymptoms
      .filter((d) => d.areaId === selectedAreaId)
      .map((d) => ({ key: d.id, label: d.symptomOption, isReal: false }));
    return [...realOpts, ...distractors];
  }, [bugCase, selectedAreaId]);

  if (!bugCase) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-rpg text-2xl font-bold">{tx("Kontrak Tidak Ditemukan", "Contract Not Found")}</h1>
        <Link href="/bug-hunt" className="btn-gold inline-block px-4 py-2 rounded text-xs font-semibold">
          {tx("Kembali ke Bounty Board", "Back to Bounty Board")}
        </Link>
      </main>
    );
  }

  const foundBugsInCase = bugCase.bugs.filter((b) =>
    progress.foundBugs.includes(`${bugCase.slug}:${b.id}`)
  );

  const handleAreaChange = (newAreaId: string) => {
    setSelectedAreaId(newAreaId);
    setSelectedSymptomKey("");
    setEvalResult(null);
  };

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSymptomKey) {
      setEvalResult({
        matched: false,
        message: tx(
          "Pilih terlebih dahulu anomali yang kamu amati pada dropdown di atas.",
          "Please select the anomaly you observed from the dropdown above."
        ),
      });
      return;
    }

    const distractor = bugCase.distractorSymptoms.find((d) => d.id === selectedSymptomKey);
    if (distractor) {
      setEvalResult({
        matched: false,
        message: `${tx("Bukan Bug!", "Not a Bug!")} ${distractor.explanation}`,
      });
      return;
    }

    const matchedBug = bugCase.bugs.find((b) => b.id === selectedSymptomKey);
    if (!matchedBug) {
      setEvalResult({
        matched: false,
        message: tx(
          "Laporan belum cocok dengan bug yang ada. Periksa kembali Spec / PRD di panel kiri.",
          "Report does not match a planted bug. Review the Spec / PRD in the left panel."
        ),
      });
      return;
    }

    const already = progress.foundBugs.includes(`${bugCase.slug}:${matchedBug.id}`);
    let triageScore = 50;
    const notes: string[] = [];

    if (severity === matchedBug.expectedSeverity) {
      triageScore += 25;
      notes.push(tx(`Severity (${severity}) tepat!`, `Severity (${severity}) is spot-on!`));
    } else {
      notes.push(
        tx(
          `Severity idealnya ${matchedBug.expectedSeverity} (kamu pilih ${severity}).`,
          `Ideal Severity is ${matchedBug.expectedSeverity} (you chose ${severity}).`
        )
      );
    }

    if (priority === matchedBug.expectedPriority) {
      triageScore += 25;
      notes.push(tx(`Priority (${priority}) tepat!`, `Priority (${priority}) is spot-on!`));
    } else {
      notes.push(
        tx(
          `Priority idealnya ${matchedBug.expectedPriority} (kamu pilih ${priority}).`,
          `Ideal Priority is ${matchedBug.expectedPriority} (you chose ${priority}).`
        )
      );
    }

    const bonusCoins = triageScore === 100 ? 25 : 15;
    if (!already) {
      recordBugFound(
        {
          caseSlug: bugCase.slug,
          bugId: matchedBug.id,
          title: bugTitle.trim() || matchedBug.shortLabel,
          area: matchedBug.area,
          severity,
          priority,
          stepsAndNotes: stepsAndNotes.trim() || matchedBug.idealReport,
          triageScore,
        },
        matchedBug.xpReward,
        bonusCoins
      );
    }

    setEvalResult({
      matched: true,
      alreadyFound: already,
      triageScore,
      triageFeedback: notes.join(" "),
      rootCause: matchedBug.rootCause,
      idealReport: matchedBug.idealReport,
      message: already
        ? tx(
            "Bug ini sudah pernah kamu temukan sebelumnya — berikut referensi Root Cause & Laporan Idealnya.",
            "You already logged this bug earlier — here is the Root Cause & Ideal Report reference."
          )
        : tx(
            `Bug Tervalidasi! Kamu mendapat +${matchedBug.xpReward} XP & +${bonusCoins} Guild Gold.`,
            `Bug Validated! You earned +${matchedBug.xpReward} XP & +${bonusCoins} Guild Gold.`
          ),
    });
    setBugTitle("");
    setStepsAndNotes("");
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-4">
      <div className="rpg-card rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/bug-hunt"
            className="inline-flex items-center gap-1 text-xs hover:underline"
            style={{ color: "var(--text-muted)" }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Bounty Board
          </Link>
          <span style={{ color: "var(--border)" }}>|</span>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-rpg text-sm sm:text-base font-bold">
                {bugCase.contractNumber}: {bugCase.rpgTitle}
              </h1>
              <span
                className="font-code text-[10px] px-2 py-0.5 rounded"
                style={{ backgroundColor: "var(--amber-soft)", color: "var(--amber)" }}
              >
                {bugCase.difficulty}
              </span>
            </div>
            <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
              {tx(
                "Two Visual Worlds: Panel kiri adalah aplikasi web modern realistis; panel kanan adalah Bug Report Ledger.",
                "Two Visual Worlds: Left panel is a realistic modern web app; right panel is your Bug Report Ledger."
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex items-center p-0.5 rounded text-xs"
            style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
          >
            <button
              type="button"
              onClick={() => setSprint(1)}
              data-testid="sprint-1-btn"
              className="px-2.5 py-1 rounded cursor-pointer transition-colors"
              style={{
                backgroundColor: sprint === 1 ? "var(--arcane-soft)" : "transparent",
                color: sprint === 1 ? "var(--arcane)" : "var(--text-muted)",
              }}
            >
              Sprint 1 (Clean)
            </button>
            <button
              type="button"
              onClick={() => setSprint(2)}
              data-testid="sprint-2-btn"
              className="px-2.5 py-1 rounded cursor-pointer transition-colors"
              style={{
                backgroundColor: sprint === 2 ? "var(--crimson-soft)" : "transparent",
                color: sprint === 2 ? "var(--crimson)" : "var(--text-muted)",
              }}
            >
              Sprint 2 (Buggy)
            </button>
          </div>

          <span
            className="font-code text-xs px-2.5 py-1 rounded font-semibold"
            data-testid="bug-found-counter"
            style={{
              backgroundColor: "var(--gold-soft)",
              color: "var(--gold)",
              border: "1px solid var(--border-gold)",
            }}
          >
            {foundBugsInCase.length} / {bugCase.bugs.length} {tx("Bug", "Bugs")}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <section className="lg:col-span-7 rpg-card rounded-lg overflow-hidden">
          <div
            className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
            style={{ backgroundColor: "var(--surface-elevated)", borderBottom: "1px solid var(--border)" }}
          >
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "var(--border)" }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "var(--border)" }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "var(--border)" }} />
              </div>
              <span
                className="font-code text-[11px] px-2.5 py-0.5 rounded"
                style={{ backgroundColor: "var(--bg)", color: "var(--text-muted)" }}
              >
                {bugCase.fakeUrl}
              </span>
            </div>

            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setLeftTab("app")}
                data-testid="tab-mini-app"
                className="px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer"
                style={{
                  backgroundColor: leftTab === "app" ? "var(--gold-soft)" : "transparent",
                  color: leftTab === "app" ? "var(--gold)" : "var(--text-muted)",
                }}
              >
                Mini-App
              </button>
              <button
                type="button"
                onClick={() => setLeftTab("spec")}
                data-testid="tab-spec-prd"
                className="px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1"
                style={{
                  backgroundColor: leftTab === "spec" ? "var(--gold-soft)" : "transparent",
                  color: leftTab === "spec" ? "var(--gold)" : "var(--text-muted)",
                }}
              >
                <ScrollText className="w-3 h-3" />
                Spec / PRD ({bugCase.specs.length})
              </button>
            </div>
          </div>

          {leftTab === "app" ? (
            bugCase.slug === "form-registrasi" ? (
              <RegistrationSandbox sprint={sprint} />
            ) : (
              <EcommerceSandbox sprint={sprint} />
            )
          ) : (
            <div className="p-6 space-y-4">
              <div>
                <div className="text-xs uppercase tracking-widest font-rpg" style={{ color: "var(--gold)" }}>
                  Scroll of Requirements (PRD)
                </div>
                <h2 className="font-rpg text-lg font-bold mt-0.5">{bugCase.appTitle}</h2>
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                  {tx(
                    "Bandingkan perilaku Mini-App pada Sprint 2 dengan 5 aturan spesifikasi resmi di bawah ini:",
                    "Compare Sprint 2 Mini-App behavior against these 5 official product requirements:"
                  )}
                </p>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {bugCase.specs.map((spec, idx) => (
                  <li
                    key={idx}
                    className="p-3 rounded leading-relaxed"
                    style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
                  >
                    {spec}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setLeftTab("app")}
                className="btn-outline px-4 py-2 rounded text-xs font-semibold cursor-pointer"
              >
                {tx("Kembali ke Mini-App untuk Pengujian", "Back to Mini-App for Testing")}
              </button>
            </div>
          )}
        </section>

        <section className="lg:col-span-5 rpg-card rpg-card-ornate rounded-lg p-5 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3" style={{ borderBottom: "1px solid var(--border)" }}>
            <div>
              <div className="font-rpg text-base font-bold" style={{ color: "var(--gold)" }}>
                Bug Report Ledger
              </div>
              <div className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                {tx("Laporkan anomali & latih triage Severity / Priority", "Log defects & practice Severity / Priority triage")}
              </div>
            </div>
            <Bug className="w-5 h-5" style={{ color: "var(--crimson)" }} />
          </div>

          <div
            className="grid grid-cols-3 gap-1 p-1 rounded text-xs"
            style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
          >
            <button
              type="button"
              onClick={() => setRightTab("report")}
              className="py-1.5 rounded font-medium cursor-pointer"
              style={{
                backgroundColor: rightTab === "report" ? "var(--gold-soft)" : "transparent",
                color: rightTab === "report" ? "var(--gold)" : "var(--text-muted)",
              }}
            >
              {tx("Lapor Bug", "Report Bug")}
            </button>
            <button
              type="button"
              onClick={() => setRightTab("found")}
              className="py-1.5 rounded font-medium cursor-pointer"
              style={{
                backgroundColor: rightTab === "found" ? "var(--gold-soft)" : "transparent",
                color: rightTab === "found" ? "var(--gold)" : "var(--text-muted)",
              }}
            >
              {tx(`Temuan (${foundBugsInCase.length}/5)`, `Found (${foundBugsInCase.length}/5)`)}
            </button>
            <button
              type="button"
              onClick={() => setRightTab("hints")}
              className="py-1.5 rounded font-medium cursor-pointer"
              style={{
                backgroundColor: rightTab === "hints" ? "var(--gold-soft)" : "transparent",
                color: rightTab === "hints" ? "var(--gold)" : "var(--text-muted)",
              }}
            >
              {tx("Hint", "Hints")}
            </button>
          </div>

          {rightTab === "report" && (
            <form onSubmit={handleSubmitReport} className="space-y-3 text-xs">
              <div>
                <label htmlFor="bug-area" className="block text-[11px] mb-1" style={{ color: "var(--text-muted)" }}>
                  {tx("1. Area Modul", "1. Module Area")}
                </label>
                <select
                  id="bug-area"
                  data-testid="report-area-select"
                  value={selectedAreaId}
                  onChange={(e) => handleAreaChange(e.target.value)}
                  className="w-full px-3 py-2 rounded"
                  style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
                >
                  {bugCase.areas.map((area) => (
                    <option key={area.id} value={area.id}>
                      {area.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="bug-symptom" className="block text-[11px] mb-1" style={{ color: "var(--text-muted)" }}>
                  {tx("2. Anomali yang Diamati", "2. Observed Anomaly")}
                </label>
                <select
                  id="bug-symptom"
                  data-testid="report-symptom-select"
                  value={selectedSymptomKey}
                  onChange={(e) => {
                    setSelectedSymptomKey(e.target.value);
                    setEvalResult(null);
                  }}
                  className="w-full px-3 py-2 rounded"
                  style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
                >
                  <option value="">
                    {tx("-- Pilih perilaku yang kamu temukan --", "-- Select the behavior you observed --")}
                  </option>
                  {symptomOptions.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="bug-severity" className="block text-[11px] mb-1" style={{ color: "var(--text-muted)" }}>
                    {tx("3. Severity (Dampak)", "3. Severity (Impact)")}
                  </label>
                  <select
                    id="bug-severity"
                    data-testid="report-severity-select"
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value as Severity)}
                    className="w-full px-2.5 py-2 rounded"
                    style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
                  >
                    <option value="Critical">Critical</option>
                    <option value="Major">Major</option>
                    <option value="Minor">Minor</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="bug-priority" className="block text-[11px] mb-1" style={{ color: "var(--text-muted)" }}>
                    {tx("4. Priority (Urgensi)", "4. Priority (Urgency)")}
                  </label>
                  <select
                    id="bug-priority"
                    data-testid="report-priority-select"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as Priority)}
                    className="w-full px-2.5 py-2 rounded"
                    style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
                  >
                    <option value="High">High (P1)</option>
                    <option value="Medium">Medium (P2)</option>
                    <option value="Low">Low (P3)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="bug-title" className="block text-[11px] mb-1" style={{ color: "var(--text-muted)" }}>
                  {tx("5. Judul Bug (Opsional — format [Modul] Masalah)", "5. Bug Title (Optional — [Module] Issue format)")}
                </label>
                <input
                  id="bug-title"
                  type="text"
                  value={bugTitle}
                  onChange={(e) => setBugTitle(e.target.value)}
                  placeholder={tx(
                    "Contoh: [Cart] Total negatif saat promo melebihi subtotal",
                    "Example: [Cart] Negative total when voucher exceeds subtotal"
                  )}
                  className="w-full px-3 py-2 rounded"
                  style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
                />
              </div>

              <div>
                <label htmlFor="bug-steps" className="block text-[11px] mb-1" style={{ color: "var(--text-muted)" }}>
                  {tx("6. Catatan Steps & Expected vs Actual (Opsional)", "6. Steps & Expected vs Actual Notes (Optional)")}
                </label>
                <textarea
                  id="bug-steps"
                  rows={2}
                  value={stepsAndNotes}
                  onChange={(e) => setStepsAndNotes(e.target.value)}
                  placeholder="Expected: ... Actual: ..."
                  className="w-full px-3 py-2 rounded resize-none"
                  style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
                />
              </div>

              <button
                type="submit"
                data-testid="submit-bug-report-btn"
                className="w-full btn-gold py-2.5 rounded text-xs font-semibold cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                {tx("Kirim & Evaluasi Bug Report", "Submit & Evaluate Bug Report")}
              </button>

              {evalResult && (
                <div
                  data-testid="bug-eval-feedback"
                  className="rounded p-3.5 space-y-2 leading-relaxed"
                  style={{
                    backgroundColor: evalResult.matched ? "var(--emerald-soft)" : "var(--crimson-soft)",
                    border: `1px solid ${evalResult.matched ? "rgba(52,168,118,0.35)" : "rgba(201,74,82,0.35)"}`,
                  }}
                >
                  <div
                    className="font-bold flex items-center gap-1.5"
                    style={{ color: evalResult.matched ? "var(--emerald)" : "var(--crimson)" }}
                  >
                    {evalResult.matched ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                    )}
                    <span>{evalResult.message}</span>
                  </div>

                  {evalResult.triageFeedback && (
                    <div className="text-[11px]" style={{ color: "var(--text)" }}>
                      <strong>{tx("Skor Triage", "Triage Score")} ({evalResult.triageScore}/100):</strong>{" "}
                      {evalResult.triageFeedback}
                    </div>
                  )}

                  {evalResult.rootCause && (
                    <div
                      className="rounded p-2.5 text-[11px] space-y-1"
                      style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
                    >
                      <div className="font-semibold flex items-center gap-1" style={{ color: "var(--gold)" }}>
                        <FileCode2 className="w-3.5 h-3.5" />
                        {tx("Root Cause Teknis:", "Technical Root Cause:")}
                      </div>
                      <p style={{ color: "var(--text-muted)" }}>{evalResult.rootCause}</p>
                    </div>
                  )}

                  {evalResult.idealReport && (
                    <div
                      className="rounded p-2.5 text-[11px] space-y-1"
                      style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
                    >
                      <div className="font-semibold" style={{ color: "var(--arcane)" }}>
                        {tx("Contoh Laporan Ideal (Senior QA):", "Ideal Report Example (Senior QA):")}
                      </div>
                      <p className="font-code leading-relaxed" style={{ color: "var(--text)" }}>
                        {evalResult.idealReport}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </form>
          )}

          {rightTab === "found" && (
            <div className="space-y-2.5 text-xs">
              {bugCase.bugs.map((bug, idx) => {
                const isFound = progress.foundBugs.includes(`${bugCase.slug}:${bug.id}`);
                return (
                  <div
                    key={bug.id}
                    className="rounded p-3 space-y-1"
                    style={{
                      backgroundColor: isFound ? "var(--emerald-soft)" : "var(--bg)",
                      border: `1px solid ${isFound ? "rgba(52,168,118,0.35)" : "var(--border)"}`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-semibold"
                        style={{ color: isFound ? "var(--emerald)" : "var(--text-muted)" }}
                      >
                        {isFound
                          ? `✓ ${bug.shortLabel}`
                          : tx(`Bug Tersembunyi #${idx + 1} (${bug.area})`, `Hidden Bug #${idx + 1} (${bug.area})`)}
                      </span>
                      <span className="font-code text-[10px]" style={{ color: "var(--gold)" }}>
                        +{bug.xpReward} XP
                      </span>
                    </div>
                    {isFound && (
                      <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                        Ideal Triage: {bug.expectedSeverity} / {bug.expectedPriority} — {bug.rootCause}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {rightTab === "hints" && (
            <div className="space-y-2.5 text-xs">
              <p style={{ color: "var(--text-muted)" }}>
                {tx(
                  "Buntu mencari bug yang tersisa? Buka petunjuk bertahap di bawah ini (Level 1 → Level 2).",
                  "Stuck hunting the remaining bugs? Reveal staged hints below (Level 1 → Level 2)."
                )}
              </p>
              {bugCase.bugs.map((bug, idx) => {
                const isFound = progress.foundBugs.includes(`${bugCase.slug}:${bug.id}`);
                const lvl = revealedHints[bug.id] ?? 0;
                return (
                  <div
                    key={bug.id}
                    className="rounded p-3 space-y-2"
                    style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold">
                        Bug #{idx + 1} · {bug.area}
                      </span>
                      {isFound ? (
                        <span style={{ color: "var(--emerald)" }}>{tx("Sudah Ditemukan ✓", "Found ✓")}</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedHints((prev) => ({
                              ...prev,
                              [bug.id]: Math.min(2, (prev[bug.id] ?? 0) + 1),
                            }))
                          }
                          className="btn-outline px-2 py-0.5 rounded text-[11px] cursor-pointer inline-flex items-center gap-1"
                        >
                          <Lightbulb className="w-3 h-3" style={{ color: "var(--amber)" }} />
                          {lvl === 0
                            ? tx("Buka Hint 1", "Reveal Hint 1")
                            : lvl === 1
                            ? tx("Buka Hint 2", "Reveal Hint 2")
                            : tx("Hint Penuh", "All Hints Shown")}
                        </button>
                      )}
                    </div>
                    {lvl >= 1 && !isFound && (
                      <div className="text-[11px]" style={{ color: "var(--amber)" }}>
                        <strong>Hint 1:</strong> {bug.hint1}
                      </div>
                    )}
                    {lvl >= 2 && !isFound && (
                      <div className="text-[11px]" style={{ color: "var(--gold)" }}>
                        <strong>Hint 2:</strong> {bug.hint2}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
