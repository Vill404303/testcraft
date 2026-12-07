"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, CheckCircle2, Clock, ArrowRight, Sparkles } from "lucide-react";
import { getLessons } from "@/data/lessons";
import { useProgress } from "@/context/ProgressContext";
import { useLanguage } from "@/context/LanguageContext";

export default function LearnIndexPage() {
  const { lang, tx } = useLanguage();
  const { progress } = useProgress();
  const lessons = getLessons(lang);
  const completedCount = progress.completedLessons.length;
  const percent = Math.round((completedCount / lessons.length) * 100);

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest font-rpg" style={{ color: "var(--gold)" }}>
            01 · Codex — Tomes of QA
          </div>
          <h1 className="font-rpg text-2xl sm:text-3xl font-bold mt-1">
            {tx("Kurikulum & Materi QA Terstruktur", "Structured QA Curriculum & Lessons")}
          </h1>
          <p className="text-sm mt-1.5 max-w-2xl" style={{ color: "var(--text-muted)" }}>
            {tx(
              "Disusun mengikuti silabus ISTQB CTFL 4.0 dan kebutuhan kerja QA modern. Selesaikan bacaan + mini kuis di setiap bab untuk mendapatkan XP dan naik level!",
              "Aligned with the ISTQB CTFL 4.0 syllabus and modern QA engineering roles. Finish each chapter and its mini quiz to earn XP and level up!"
            )}
          </p>
        </div>

        <div className="rpg-card rounded-lg px-4 py-3 text-xs shrink-0 min-w-[180px]">
          <div className="flex items-center justify-between mb-1.5">
            <span style={{ color: "var(--text-muted)" }}>{tx("Progres Codex", "Codex Progress")}</span>
            <span className="font-code font-bold" style={{ color: "var(--gold)" }}>
              {completedCount}/{lessons.length} ({percent}%)
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "var(--bg)" }}>
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${percent}%`,
                background: "linear-gradient(90deg, var(--arcane), var(--gold))",
              }}
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {lessons.map((lesson) => {
          const isDone = progress.completedLessons.includes(lesson.slug);
          return (
            <Link
              key={lesson.slug}
              href={`/learn/${lesson.slug}`}
              data-testid={`lesson-card-${lesson.slug}`}
              className="rpg-card rpg-card-hover rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 block"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className="font-rpg font-bold px-2 py-0.5 rounded"
                    style={{ backgroundColor: "var(--gold-soft)", color: "var(--gold)" }}
                  >
                    {lesson.chapterNumber}
                  </span>
                  <span
                    className="font-code text-[11px] px-2 py-0.5 rounded"
                    style={{ backgroundColor: "var(--surface-elevated)", color: "var(--text-muted)" }}
                  >
                    {lesson.levelTag}
                  </span>
                  <span className="flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
                    <Clock className="w-3.5 h-3.5" />
                    {lesson.duration}
                  </span>
                  <span className="flex items-center gap-1 font-code" style={{ color: "var(--arcane)" }}>
                    <Sparkles className="w-3.5 h-3.5" />
                    +{lesson.xpReward} XP
                  </span>
                </div>

                <div>
                  <h2 className="font-rpg text-lg font-bold flex flex-wrap items-center gap-2">
                    <span>{lesson.rpgTitle}</span>
                    <span className="text-xs font-sans font-medium" style={{ color: "var(--gold)" }}>
                      · {lesson.qaTitle}
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm mt-1 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {lesson.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {isDone ? (
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold"
                    style={{ backgroundColor: "var(--emerald-soft)", color: "var(--emerald)" }}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {tx("Selesai", "Completed")}
                  </span>
                ) : (
                  <span className="btn-outline px-3.5 py-2 rounded text-xs font-semibold inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    {tx("Baca Bab", "Read Tome")}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
