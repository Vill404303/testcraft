"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShieldCheck,
  Coins,
  Sun,
  Moon,
  Menu,
  X,
  Cloud,
  Sparkles,
  Award,
  Globe,
} from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { useLanguage } from "@/context/LanguageContext";
import { AuthModal } from "./AuthModal";

export function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, tx } = useLanguage();
  const {
    progress,
    levelInfo,
    levelPercent,
    equippedTitleObj,
    theme,
    toggleTheme,
    user,
    toasts,
    dismissToast,
  } = useProgress();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  const navLinks = [
    { href: "/learn", rpg: "Codex", qa: tx("Materi", "Lessons") },
    { href: "/test-design", rpg: "Alchemy", qa: "BVA/EP" },
    { href: "/bug-hunt", rpg: "Bounty", qa: "Bug Hunt" },
    { href: "/api-lab", rpg: "Relay", qa: "API" },
    { href: "/automation-lab", rpg: "Foundry", qa: "Auto" },
    { href: "/vault", rpg: "Vault", qa: tx("Toko", "Shop") },
  ];

  return (
    <>
      <header
        className="sticky top-0 z-40"
        style={{
          backgroundColor: "var(--surface)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0" data-testid="nav-brand">
            <div
              className="w-9 h-9 rounded flex items-center justify-center transition-colors"
              style={{
                backgroundColor: "var(--gold-soft)",
                border: "1px solid var(--border-gold)",
                color: "var(--gold)",
              }}
            >
              <ShieldCheck className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <div>
              <div className="font-rpg text-base font-bold leading-none" style={{ color: "var(--gold)" }}>
                TESTCRAFT
              </div>
              <div className="text-[11px] mt-0.5" style={{ color: "var(--text-muted)" }}>
                QA Learning Guild
              </div>
            </div>
          </Link>

          {/* Desktop Dual-Label Navigation */}
          <nav className="hidden lg:flex items-center gap-5" aria-label={tx("Navigasi Utama", "Main Navigation")}>
            {navLinks.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-testid={`nav-${item.href.replace("/", "")}`}
                  className="text-xs py-1.5 transition-colors flex items-center gap-1"
                  style={{
                    color: active ? "var(--gold)" : "var(--text)",
                    borderBottom: active ? "1.5px solid var(--gold)" : "1.5px solid transparent",
                  }}
                >
                  <span className="font-semibold">{item.rpg}</span>
                  <span style={{ color: "var(--text-muted)" }}>· {item.qa}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right HUD: Level/XP, Guild Gold, Language, Theme, Sync */}
          <div className="flex items-center gap-2">
            {/* Compact XP & Title HUD */}
            <Link
              href="/vault"
              className="hidden xl:flex flex-col items-end pr-2"
              title={`Level ${levelInfo.level} (${progress.xp}/${levelInfo.nextXp} XP) — ${tx(
                "Klik untuk kelola Gelar",
                "Click to manage Titles"
              )}`}
              data-testid="hud-level"
            >
              <div className="flex items-center gap-1.5 text-xs">
                <span className="font-rpg font-bold" style={{ color: "var(--gold)" }}>
                  Lv.{levelInfo.level}
                </span>
                <span className="font-medium max-w-[130px] truncate" style={{ color: "var(--text)" }}>
                  {equippedTitleObj.name}
                </span>
              </div>
              <div
                className="w-28 h-1.5 rounded-full overflow-hidden mt-1"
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
            </Link>

            {/* Guild Gold Counter */}
            <Link
              href="/vault"
              data-testid="hud-coins"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-code font-semibold cursor-pointer transition-colors"
              style={{
                backgroundColor: "var(--gold-soft)",
                border: "1px solid var(--border-gold)",
                color: "var(--gold)",
              }}
              title={tx(
                "Guild Gold — Tukarkan dengan Gelar Profil & Cheatsheet QA di Vault",
                "Guild Gold — Redeem for Profile Titles & QA Cheatsheets in the Vault"
              )}
            >
              <Coins className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>{progress.coins}</span>
            </Link>

            {/* Language Switcher (ID / EN) */}
            <div
              className="flex items-center p-0.5 rounded text-[11px] font-code"
              style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
              role="group"
              aria-label={tx("Pilih Bahasa", "Choose Language")}
              data-testid="lang-switcher"
            >
              <button
                type="button"
                onClick={() => setLang("id")}
                data-testid="lang-btn-id"
                className="px-2 py-1 rounded font-semibold cursor-pointer transition-colors"
                style={{
                  backgroundColor: lang === "id" ? "var(--gold-soft)" : "transparent",
                  color: lang === "id" ? "var(--gold)" : "var(--text-muted)",
                }}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                data-testid="lang-btn-en"
                className="px-2 py-1 rounded font-semibold cursor-pointer transition-colors"
                style={{
                  backgroundColor: lang === "en" ? "var(--gold-soft)" : "transparent",
                  color: lang === "en" ? "var(--gold)" : "var(--text-muted)",
                }}
              >
                EN
              </button>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label={tx("Ganti tema gelap atau terang", "Toggle dark or light theme")}
              data-testid="theme-toggle"
              className="p-2 rounded cursor-pointer btn-outline"
              title={
                theme === "dark"
                  ? tx("Ganti ke Vellum Light", "Switch to Vellum Light")
                  : tx("Ganti ke Obsidian Dark", "Switch to Obsidian Dark")
              }
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <Moon className="w-4 h-4" strokeWidth={1.75} />
              )}
            </button>

            {/* Sync / Auth Button */}
            <button
              onClick={() => setAuthOpen(true)}
              data-testid="sync-button"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium cursor-pointer btn-outline"
            >
              <Cloud className="w-3.5 h-3.5" style={{ color: user ? "var(--emerald)" : "var(--gold)" }} />
              <span>{user ? "Synced" : tx("Sync Akun", "Cloud Sync")}</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={tx("Buka menu navigasi", "Open navigation menu")}
              className="lg:hidden p-2 rounded cursor-pointer btn-outline"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            className="lg:hidden px-4 pb-4 pt-2 space-y-2.5"
            style={{ backgroundColor: "var(--surface)", borderTop: "1px solid var(--border)" }}
          >
            <div
              className="p-3 rounded flex items-center justify-between text-xs"
              style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
            >
              <div>
                <span className="font-rpg font-bold" style={{ color: "var(--gold)" }}>
                  Lv.{levelInfo.level}
                </span>{" "}
                <span>{equippedTitleObj.name}</span>
              </div>
              <span className="font-code" style={{ color: "var(--text-muted)" }}>
                {progress.xp} XP
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2.5 rounded text-xs flex items-center justify-between"
                    style={{
                      backgroundColor: active ? "var(--gold-soft)" : "var(--bg)",
                      border: `1px solid ${active ? "var(--border-gold)" : "var(--border)"}`,
                      color: active ? "var(--gold)" : "var(--text)",
                    }}
                  >
                    <span className="font-semibold">{item.rpg}</span>
                    <span style={{ color: "var(--text-muted)" }}>{item.qa}</span>
                  </Link>
                );
              })}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setLang(lang === "id" ? "en" : "id")}
                className="btn-outline px-3 py-2 rounded text-xs font-medium cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Globe className="w-3.5 h-3.5" style={{ color: "var(--gold)" }} />
                {lang === "id" ? "Switch to English" : "Ganti ke Indonesia"}
              </button>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  setAuthOpen(true);
                }}
                className="flex-1 btn-outline py-2 rounded text-xs font-medium cursor-pointer flex items-center justify-center gap-2"
              >
                <Cloud className="w-3.5 h-3.5" />
                {user ? `Synced: ${user.email}` : tx("Sync Akun", "Cloud Sync")}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Level-Up & XP Toast Stack */}
      {toasts.length > 0 && (
        <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)]">
          {toasts.map((t) => (
            <div
              key={t.id}
              className="rpg-card rpg-card-ornate rounded-lg p-3.5 flex items-start gap-3"
              style={{
                borderColor: t.kind === "levelup" ? "var(--gold)" : "var(--border-gold)",
              }}
            >
              <div
                className="w-8 h-8 rounded flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: t.kind === "levelup" ? "var(--gold-soft)" : "var(--arcane-soft)",
                  color: t.kind === "levelup" ? "var(--gold)" : "var(--arcane)",
                }}
              >
                {t.kind === "levelup" ? <Award className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              </div>
              <div className="flex-1 min-w-0">
                <div
                  className={`text-xs font-bold ${t.kind === "levelup" ? "font-rpg" : ""}`}
                  style={{ color: t.kind === "levelup" ? "var(--gold)" : "var(--text)" }}
                >
                  {t.title}
                </div>
                <p className="text-xs mt-0.5 leading-snug" style={{ color: "var(--text-muted)" }}>
                  {t.description}
                </p>
              </div>
              <button
                onClick={() => dismissToast(t.id)}
                aria-label={tx("Tutup notifikasi", "Dismiss notification")}
                className="p-1 cursor-pointer opacity-70 hover:opacity-100"
                style={{ color: "var(--text-muted)" }}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}
