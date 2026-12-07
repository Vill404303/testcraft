"use client";

import React, { useEffect, useState } from "react";
import { X, ShieldCheck, Cloud, LogOut, AlertCircle, CheckCircle2 } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { useProgress } from "@/context/ProgressContext";
import { useLanguage } from "@/context/LanguageContext";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export function AuthModal({ open, onClose }: AuthModalProps) {
  const { tx } = useLanguage();
  const { user, supabaseReady, syncStatus, signOutUser, progress, levelInfo, equippedTitleObj } =
    useProgress();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setErrorMsg(
        tx(
          "Konfigurasi Supabase (.env.local) belum dihubungkan.",
          "Supabase configuration (.env.local) is not connected yet."
        )
      );
      return;
    }

    setLoading(true);
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          setErrorMsg(error.message);
        } else {
          setSuccessMsg(
            tx(
              "Berhasil masuk. Progress lokal sedang disinkronkan ke cloud.",
              "Signed in. Syncing your local progress to the cloud."
            )
          );
          setTimeout(onClose, 900);
        }
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) {
          setErrorMsg(error.message);
        } else {
          setSuccessMsg(
            tx(
              "Pendaftaran berhasil. Cek email untuk konfirmasi (jika aktif) atau langsung masuk.",
              "Sign-up successful. Check your email to confirm (if enabled) or sign in directly."
            )
          );
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(5, 6, 8, 0.78)" }}
      role="dialog"
      aria-modal="true"
      aria-label={tx("Sinkronisasi Akun TestCraft", "TestCraft Account Sync")}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="rpg-card rpg-card-ornate w-full max-w-md rounded-sm p-6 space-y-5"
        style={{ boxShadow: "var(--shadow-modal)" }}
      >
        <div className="flex items-start justify-between gap-3 pb-3" style={{ borderBottom: "1px solid var(--border)" }}>
          <div>
            <div className="font-rpg text-base font-bold" style={{ color: "var(--gold)" }}>
              Guild Cloud Sync
            </div>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              {tx(
                "Simpan dan sinkronkan progress belajar lintas perangkat via Supabase.",
                "Save and sync your learning progress across devices via Supabase."
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={tx("Tutup modal", "Close modal")}
            className="p-1.5 rounded-sm hover:opacity-80"
            style={{ color: "var(--text-muted)" }}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div
          className="rounded-sm p-3.5 text-xs flex items-center justify-between gap-3"
          style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
        >
          <div>
            <div className="font-semibold" style={{ color: "var(--text)" }}>
              Lv. {levelInfo.level} · {equippedTitleObj.name}
            </div>
            <div className="mt-0.5 font-code" style={{ color: "var(--text-muted)" }}>
              {progress.xp} XP · {progress.coins} Gold · {progress.foundBugs.length}{" "}
              {tx("Bug", "Bugs")}
            </div>
          </div>
          <span
            className="px-2 py-0.5 rounded-xs font-code text-[11px]"
            style={{
              backgroundColor: syncStatus === "synced" ? "var(--emerald-soft)" : "var(--gold-soft)",
              color: syncStatus === "synced" ? "var(--emerald)" : "var(--gold)",
            }}
          >
            {syncStatus === "synced" ? "Cloud Synced" : "Guest Local"}
          </span>
        </div>

        {user ? (
          <div className="space-y-4">
            <div
              className="rounded-sm p-3.5 text-xs flex items-center gap-3"
              style={{ backgroundColor: "var(--emerald-soft)", border: "1px solid rgba(79,178,134,0.35)" }}
            >
              <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" style={{ color: "var(--emerald)" }} />
              <div>
                <div className="font-semibold" style={{ color: "var(--emerald)" }}>
                  {tx("Terhubung sebagai", "Connected as")} {user.email}
                </div>
                <div className="mt-0.5" style={{ color: "var(--text-muted)" }}>
                  {tx(
                    "Setiap XP, Koin, bug yang ditemukan, dan item Vault tersimpan otomatis di Supabase.",
                    "Every XP, Coin, bug found, and Vault item is saved automatically to Supabase."
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={async () => {
                await signOutUser();
                onClose();
              }}
              className="w-full btn-outline py-2.5 min-h-[44px] rounded-sm text-xs font-semibold flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              {tx("Keluar dari Akun Cloud", "Sign Out of Cloud Account")}
            </button>
          </div>
        ) : !supabaseReady ? (
          <div className="space-y-3">
            <div
              className="rounded-sm p-3.5 text-xs space-y-2"
              style={{ backgroundColor: "var(--amber-soft)", border: "1px solid rgba(217,160,67,0.35)" }}
            >
              <div className="flex items-center gap-2 font-semibold" style={{ color: "var(--amber)" }}>
                <Cloud className="w-4 h-4 shrink-0" aria-hidden="true" />
                {tx("Mode Guest Aktif", "Guest Mode Active")}
              </div>
              <p className="leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {tx(
                  "Semua progress belajar kamu tersimpan otomatis di browser ini (LocalStorage).",
                  "All your learning progress is automatically saved in this browser (LocalStorage)."
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full btn-gold py-2.5 min-h-[44px] rounded-sm text-xs font-semibold"
            >
              {tx("Lanjutkan di Mode Guest", "Continue in Guest Mode")}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div
              className="grid grid-cols-2 gap-1 p-1 rounded-sm"
              style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
            >
              <button
                type="button"
                onClick={() => setMode("login")}
                className="py-2 rounded-xs font-medium transition-colors"
                style={{
                  backgroundColor: mode === "login" ? "var(--gold-soft)" : "transparent",
                  color: mode === "login" ? "var(--gold)" : "var(--text-muted)",
                }}
              >
                {tx("Masuk", "Sign In")}
              </button>
              <button
                type="button"
                onClick={() => setMode("register")}
                className="py-2 rounded-xs font-medium transition-colors"
                style={{
                  backgroundColor: mode === "register" ? "var(--gold-soft)" : "transparent",
                  color: mode === "register" ? "var(--gold)" : "var(--text-muted)",
                }}
              >
                {tx("Daftar Baru", "Sign Up")}
              </button>
            </div>

            <div>
              <label htmlFor="auth-email" className="block mb-1" style={{ color: "var(--text-muted)" }}>
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full px-3 py-2.5 rounded-sm text-sm"
                style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
              />
            </div>

            <div>
              <label htmlFor="auth-password" className="block mb-1" style={{ color: "var(--text-muted)" }}>
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={tx("Minimal 6 karakter", "Minimum 6 characters")}
                className="w-full px-3 py-2.5 rounded-sm text-sm"
                style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-sm p-2.5 flex items-center gap-2"
                style={{ backgroundColor: "var(--crimson-soft)", color: "var(--crimson)" }}
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div
                role="status"
                className="rounded-sm p-2.5 flex items-center gap-2"
                style={{ backgroundColor: "var(--emerald-soft)", color: "var(--emerald)" }}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{successMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-gold py-2.5 min-h-[44px] rounded-sm text-xs font-semibold disabled:opacity-60"
            >
              {loading
                ? tx("Memproses...", "Processing...")
                : mode === "login"
                ? tx("Masuk & Sinkronkan Progress", "Sign In & Sync Progress")
                : tx("Buat Akun Guild", "Create Guild Account")}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
