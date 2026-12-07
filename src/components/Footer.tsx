"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { tx } = useLanguage();
  return (
    <footer
      className="mt-16"
      style={{
        backgroundColor: "var(--surface)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4" style={{ color: "var(--gold)" }} />
          <span className="font-rpg font-bold" style={{ color: "var(--gold)" }}>
            TESTCRAFT
          </span>
          <span style={{ color: "var(--text-muted)" }}>
            — {tx("Platform Belajar QA Terbuka (ISTQB 4.0 & Praktik Industri)", "Open QA Learning Platform (ISTQB 4.0 & Real-World Practice)")}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4" style={{ color: "var(--text-muted)" }}>
          <Link href="/learn" className="hover:underline">Codex</Link>
          <Link href="/test-design" className="hover:underline">Alchemy BVA/EP</Link>
          <Link href="/bug-hunt" className="hover:underline">Bounty Arena</Link>
          <Link href="/api-lab" className="hover:underline">API Relay</Link>
          <Link href="/automation-lab" className="hover:underline">Automation Foundry</Link>
          <Link href="/vault" className="hover:underline">Guild Vault</Link>
        </div>
      </div>
    </footer>
  );
}
