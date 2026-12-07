"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Sparkles,
  Lightbulb,
  BookOpen,
} from "lucide-react";
import { getLessons, getLessonBySlug } from "@/data/lessons";
import { useProgress } from "@/context/ProgressContext";
import { useLanguage } from "@/context/LanguageContext";

export default function LessonDetailPage() {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug : "";
  const { lang, tx } = useLanguage();
  const lessons = getLessons(lang);
  const lesson = getLessonBySlug(slug, lang);
  const { progress, completeLesson } = useProgress();

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!lesson) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-rpg text-2xl font-bold">{tx("Tome Tidak Ditemukan", "Tome Not Found")}</h1>
        <Link href="/learn" className="btn-gold inline-block px-4 py-2 rounded text-xs font-semibold">
          {tx("Kembali ke Codex", "Back to Codex")}
        </Link>
      </main>
    );
  }

  const isDone = progress.completedLessons.includes(lesson.slug);
  const currentIndex = lessons.findIndex((l) => l.slug === lesson.slug);
  const nextLesson = lessons[currentIndex + 1];

  const allAnswered = lesson.quiz.every((q) => answers[q.id] !== undefined);
  const allCorrect = lesson.quiz.every((q) => answers[q.id] === q.correctIndex);

  const handleSubmitQuiz = () => {
    setSubmitted(true);
    if (allCorrect) {
      completeLesson(lesson.slug, lesson.xpReward);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <Link
          href="/learn"
          className="inline-flex items-center gap-1.5 hover:underline"
          style={{ color: "var(--text-muted)" }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {tx("Kembali ke Codex", "Back to Codex")}
        </Link>
        <div className="flex items-center gap-2">
          <span
            className="font-code px-2 py-0.5 rounded"
            style={{ backgroundColor: "var(--gold-soft)", color: "var(--gold)" }}
          >
            +{lesson.xpReward} XP
          </span>
          {isDone && (
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-semibold"
              style={{ backgroundColor: "var(--emerald-soft)", color: "var(--emerald)" }}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {tx("Selesai", "Completed")}
            </span>
          )}
        </div>
      </div>

      {/* Header */}
      <header className="rpg-card rpg-card-ornate rounded-lg p-6 space-y-2">
        <div className="text-xs uppercase tracking-widest font-rpg" style={{ color: "var(--gold)" }}>
          {lesson.chapterNumber} · {lesson.levelTag} · {lesson.duration}
        </div>
        <h1 className="font-rpg text-2xl sm:text-3xl font-bold">{lesson.rpgTitle}</h1>
        <div className="text-sm font-medium" style={{ color: "var(--gold)" }}>
          {lesson.qaTitle}
        </div>
        <p className="text-sm pt-1 leading-relaxed" style={{ color: "var(--text-muted)" }}>
          {lesson.summary}
        </p>
      </header>

      {/* Lesson Sections */}
      <article className="space-y-5">
        {lesson.sections.map((sec, idx) => (
          <section key={idx} className="rpg-card rounded-lg p-6 space-y-3">
            <h2 className="font-rpg text-lg font-bold flex items-center gap-2">
              <BookOpen className="w-4 h-4 shrink-0" style={{ color: "var(--gold)" }} />
              {sec.heading}
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {sec.body}
            </p>
            {sec.bullets && (
              <ul className="space-y-2 pt-1 text-sm">
                {sec.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                      style={{ backgroundColor: "var(--gold)" }}
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {sec.callout && (
              <div
                className="mt-3 rounded p-3.5 text-xs flex items-start gap-2.5"
                style={{
                  backgroundColor: "var(--arcane-soft)",
                  border: "1px solid rgba(91,154,139,0.35)",
                }}
              >
                <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--arcane)" }} />
                <div>
                  <div className="font-semibold" style={{ color: "var(--arcane)" }}>
                    {sec.callout.label}
                  </div>
                  <p className="mt-0.5 leading-relaxed" style={{ color: "var(--text)" }}>
                    {sec.callout.text}
                  </p>
                </div>
              </div>
            )}
          </section>
        ))}
      </article>

      {/* Interactive Mini Quiz */}
      <section className="rpg-card rpg-card-ornate rounded-lg p-6 space-y-5" data-testid="lesson-quiz">
        <div className="flex items-center justify-between gap-2 pb-3" style={{ borderBottom: "1px solid var(--border)" }}>
          <div>
            <div className="text-xs uppercase tracking-widest font-rpg" style={{ color: "var(--gold)" }}>
              {tx("Ujian Pemahaman Bab", "Chapter Mastery Check")}
            </div>
            <h2 className="font-rpg text-lg font-bold mt-0.5">
              {tx(
                `Jawab Benar Semua untuk Klaim +${lesson.xpReward} XP`,
                `Answer All Correctly to Claim +${lesson.xpReward} XP`
              )}
            </h2>
          </div>
          <Sparkles className="w-5 h-5" style={{ color: "var(--gold)" }} />
        </div>

        <div className="space-y-5">
          {lesson.quiz.map((q, qIdx) => {
            const picked = answers[q.id];
            const isCorrect = picked === q.correctIndex;
            return (
              <div key={q.id} className="space-y-2.5">
                <div className="text-sm font-semibold">
                  {qIdx + 1}. {q.question}
                </div>
                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = picked === optIdx;
                    let borderColor = "var(--border)";
                    let bg = "var(--bg)";
                    if (submitted && optIdx === q.correctIndex) {
                      borderColor = "var(--emerald)";
                      bg = "var(--emerald-soft)";
                    } else if (submitted && selected && !isCorrect) {
                      borderColor = "var(--crimson)";
                      bg = "var(--crimson-soft)";
                    } else if (selected) {
                      borderColor = "var(--gold)";
                      bg = "var(--gold-soft)";
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => {
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                          setSubmitted(false);
                        }}
                        className="w-full text-left px-3.5 py-2.5 rounded text-xs sm:text-sm cursor-pointer transition-colors"
                        style={{ backgroundColor: bg, border: `1px solid ${borderColor}`, color: "var(--text)" }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <div
                    className="text-xs rounded p-2.5 flex items-start gap-2"
                    style={{
                      backgroundColor: isCorrect ? "var(--emerald-soft)" : "var(--crimson-soft)",
                      color: isCorrect ? "var(--emerald)" : "var(--crimson)",
                    }}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>{q.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmitQuiz}
            data-testid="submit-quiz-btn"
            className="btn-gold px-5 py-2.5 rounded text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            {isDone
              ? tx("Periksa Ulang Jawaban", "Re-check Answers")
              : tx(`Verifikasi & Klaim +${lesson.xpReward} XP`, `Verify & Claim +${lesson.xpReward} XP`)}
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {lesson.relatedLab && (
              <Link
                href={lesson.relatedLab.href}
                className="btn-outline px-4 py-2 rounded text-xs font-semibold"
              >
                {lesson.relatedLab.label}
              </Link>
            )}
            {nextLesson && (
              <Link
                href={`/learn/${nextLesson.slug}`}
                className="btn-outline px-4 py-2 rounded text-xs font-semibold inline-flex items-center gap-1.5"
              >
                {tx("Bab Berikutnya", "Next Tome")}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
