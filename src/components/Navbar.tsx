"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coins, Sun, Moon, Menu, X, Cloud, Award, Globe } from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { useLanguage } from "@/context/LanguageContext";
import { AuthModal } from "./AuthModal";

function GuildCrestMark() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M12 2.5L4.5 5.8V11.6C4.5 16.4 7.7 20.5 12 21.8C16.3 20.5 19.5 16.4 19.5 11.6V5.8L12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M12 6.5L15.2 11.5L12 16.5L8.8 11.5L12 6.5Z" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="12" cy="11.5" r="1.4" fill="currentColor" />
    </svg>
  );
}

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

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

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
          <Link href="/" className="flex items-center gap-2.5 shrink-0" data-testid="nav-brand">
            <span
              className="w-9 h-9 rounded-sm flex items-center justify-center"
              style={{
                backgroundColor: "var(--bg)",
                border: "1px solid var(--border-gold)",
                color: "var(--gold)",
              }}
            >
              <GuildCrestMark />
            </span>
            <div>
              <div className="font-rpg text-base font-bold leading-none" style={{ color: "var(--text)" }}>
                TESTCRAFT
              </div>
              <div className="text-[11px] mt-0.5" style={{ color: "var(--text-muted)" }}>
                QA Learning Guild
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5" aria-label={tx("Navigasi Utama", "Main Navigation")}>
            {navLinks.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  data-testid={`nav-${item.href.replace("/", "")}`}
                  className="text-xs py-2 transition-colors flex items-center gap-1"
                  style={{
                    color: active ? "var(--gold)" : "var(--text)",
                    borderBottom: active ? "2px solid var(--gold)" : "2px solid transparent",
                  }}
                >
                  <span className="font-semibold">{item.rpg}</span>
                  <span style={{ color: "var(--text-muted)" }}>· {item.qa}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <Link
              href="/vault"
              className="hidden xl:flex flex-col items-end pr-2"
              title={`Level ${levelInfo.level} (${progress.xp}/${levelInfo.nextXp} XP), ${tx(
                "klik untuk kelola gelar",
                "click to manage titles"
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
                className="w-28 h-1 rounded-xs overflow-hidden mt-1"
                style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
              >
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: `${levelPercent}%`,
                    backgroundColor: "var(--gold)",
                  }}
                />
              </div>
            </Link>

            <Link
              href="/vault"
              data-testid="hud-coins"
              className="flex items-center gap-1.5 px-2.5 min-h-[36px] rounded-sm text-xs font-code font-semibold"
              style={{
                backgroundColor: "var(--bg)",
                border: "1px solid var(--border-gold)",
                color: "var(--gold)",
              }}
              title={tx(
                "Guild Gold: tukarkan dengan Gelar Profil dan Cheatsheet QA di Vault",
                "Guild Gold: redeem for Profile Titles and QA Cheatsheets in the Vault"
              )}
            >
              <Coins className="w-3.5 h-3.5" aria-hidden="true" strokeWidth={1.75} />
              <span>{progress.coins}</span>
            </Link>

            <div
              className="flex items-center p-0.5 rounded-sm text-[11px] font-code"
              style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
              role="group"
              aria-label={tx("Pilih Bahasa", "Choose Language")}
              data-testid="lang-switcher"
            >
              <button
                type="button"
                onClick={() => setLang("id")}
                aria-pressed={lang === "id"}
                data-testid="lang-btn-id"
                className="px-2 py-1 rounded-xs font-semibold transition-colors"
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
                aria-pressed={lang === "en"}
                data-testid="lang-btn-en"
                className="px-2 py-1 rounded-xs font-semibold transition-colors"
                style={{
                  backgroundColor: lang === "en" ? "var(--gold-soft)" : "transparent",
                  color: lang === "en" ? "var(--gold)" : "var(--text-muted)",
                }}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={tx("Ganti tema gelap atau terang", "Toggle dark or light theme")}
              data-testid="theme-toggle"
              className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-sm btn-outline"
              title={
                theme === "dark"
                  ? tx("Ganti ke Vellum Light", "Switch to Vellum Light")
                  : tx("Ganti ke Obsidian Dark", "Switch to Obsidian Dark")
              }
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" aria-hidden="true" strokeWidth={1.75} />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" strokeWidth={1.75} />
              )}
            </button>

            <button
              type="button"
              onClick={() => setAuthOpen(true)}
              data-testid="sync-button"
              className="hidden sm:flex items-center gap-1.5 px-3 min-h-[36px] rounded-sm text-xs font-medium btn-outline"
            >
              <Cloud
                className="w-3.5 h-3.5"
                aria-hidden="true"
                style={{ color: user ? "var(--emerald)" : "var(--gold)" }}
              />
              <span>{user ? "Synced" : tx("Sync Akun", "Cloud Sync")}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-label={tx("Buka menu navigasi", "Open navigation menu")}
              className="lg:hidden p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-sm btn-outline"
            >
              {mobileOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            className="lg:hidden px-4 pb-4 pt-3 space-y-3"
            style={{ backgroundColor: "var(--surface)", borderTop: "1px solid var(--border)" }}
          >
            <div
              className="p-3 rounded-sm flex items-center justify-between text-xs"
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
                    className="px-3 py-2.5 min-h-[44px] rounded-sm text-xs flex items-center justify-between"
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
                className="btn-outline px-3 py-2.5 min-h-[44px] rounded-sm text-xs font-medium flex items-center justify-center gap-1.5"
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" style={{ color: "var(--gold)" }} />
                {lang === "id" ? "English" : "Indonesia"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setAuthOpen(true);
                }}
                className="flex-1 btn-outline py-2.5 min-h-[44px] rounded-sm text-xs font-medium flex items-center justify-center gap-2"
              >
                <Cloud className="w-3.5 h-3.5" aria-hidden="true" />
                {user ? `Synced: ${user.email}` : tx("Sync Akun", "Cloud Sync")}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Level-Up & XP Toast Stack */}
      {toasts.length > 0 && (
        <div
          className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)]"
          aria-live="polite"
        >
          {toasts.map((t) => (
            <div
              key={t.id}
              className="rpg-card rpg-card-ornate rounded-sm p-3.5 flex items-start gap-3"
              style={{
                borderColor: t.kind === "levelup" ? "var(--gold)" : "var(--border-gold)",
              }}
            >
              <div
                className="w-8 h-8 rounded-sm flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: t.kind === "levelup" ? "var(--gold-soft)" : "var(--bg)",
                  border: "1px solid var(--border-gold)",
                  color: "var(--gold)",
                }}
              >
                {t.kind === "levelup" ? (
                  <Award className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Coins className="w-4 h-4" aria-hidden="true" />
                )}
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
                type="button"
                onClick={() => dismissToast(t.id)}
                aria-label={tx("Tutup notifikasi", "Dismiss notification")}
                className="p-1 opacity-75 hover:opacity-100"
                style={{ color: "var(--text-muted)" }}
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      )}

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}
