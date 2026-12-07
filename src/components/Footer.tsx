"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { tx } = useLanguage();
  return (
    <footer
      className="mt-20"
      style={{
        backgroundColor: "var(--surface)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-rpg font-bold" style={{ color: "var(--gold)" }}>
            TESTCRAFT
          </span>
          <span style={{ color: "var(--text-muted)" }}>
            {tx(
              "Platform belajar QA terbuka berbasis kurikulum ISTQB 4.0 dan praktik langsung.",
              "Open QA learning platform grounded in ISTQB 4.0 and hands-on testing labs."
            )}
          </span>
        </div>

        <nav
          className="flex flex-wrap items-center gap-4"
          aria-label={tx("Tautan Footer", "Footer Links")}
          style={{ color: "var(--text-muted)" }}
        >
          <Link href="/learn" className="hover:underline">Codex</Link>
          <Link href="/test-design" className="hover:underline">Alchemy</Link>
          <Link href="/bug-hunt" className="hover:underline">Bounty</Link>
          <Link href="/api-lab" className="hover:underline">Relay</Link>
          <Link href="/automation-lab" className="hover:underline">Foundry</Link>
          <Link href="/vault" className="hover:underline">Vault</Link>
        </nav>
      </div>
    </footer>
  );
}
