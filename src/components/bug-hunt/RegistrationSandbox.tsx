"use client";

import React, { useState } from "react";
import { RotateCcw, CheckCircle2, AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface RegistrationSandboxProps {
  sprint: 1 | 2;
}

export function RegistrationSandbox({ sprint }: RegistrationSandboxProps) {
  const { tx } = useLanguage();
  const [fullName, setFullName] = useState("Raka Pratama");
  const [email, setEmail] = useState("raka@perusahaan.id");
  const [age, setAge] = useState("24");
  const [password, setPassword] = useState("Rahasia123");
  const [confirmPassword, setConfirmPassword] = useState("Rahasia123");
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  const handleReset = () => {
    setFullName("Raka Pratama");
    setEmail("raka@perusahaan.id");
    setAge("24");
    setPassword("Rahasia123");
    setConfirmPassword("Rahasia123");
    setAgreeTerms(true);
    setErrors([]);
    setSubmittedMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedMsg(null);
    const nextErrors: string[] = [];
    const parsedAge = Number(age);

    if (!fullName.trim()) {
      nextErrors.push(tx("Nama lengkap wajib diisi.", "Full name is required."));
    }

    if (sprint === 1) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        nextErrors.push(
          tx(
            "Format email tidak valid (harus mengandung '@' dan domain).",
            "Invalid email format (must contain '@' and a domain)."
          )
        );
      }
      if (password.length < 8) {
        nextErrors.push(tx("Password minimal 8 karakter.", "Password must be at least 8 characters."));
      }
      if (password !== confirmPassword) {
        nextErrors.push(
          tx("Konfirmasi password tidak cocok dengan password.", "Confirm password does not match password.")
        );
      }
      if (!Number.isFinite(parsedAge) || parsedAge < 18 || parsedAge > 60) {
        nextErrors.push(
          tx("Umur pendaftar harus antara 18 sampai 60 tahun.", "Age must be between 18 and 60 years old.")
        );
      }
      if (!agreeTerms) {
        nextErrors.push(
          tx("Anda wajib menyetujui Syarat & Ketentuan.", "You must agree to the Terms & Conditions.")
        );
      }
    } else {
      if (!email.trim()) {
        nextErrors.push(tx("Email wajib diisi.", "Email is required."));
      }
      if (!password) {
        nextErrors.push(tx("Password wajib diisi.", "Password is required."));
      }
      if (!Number.isFinite(parsedAge) || parsedAge < 0 || parsedAge > 60) {
        nextErrors.push(tx("Umur pendaftar tidak valid (maksimal 60 tahun).", "Invalid age (max 60 years)."));
      }
    }

    setErrors(nextErrors);
    if (nextErrors.length === 0) {
      setSubmittedMsg(
        tx(
          `Akun untuk "${fullName.trim()}" (${email.trim()}, umur ${parsedAge} th) berhasil didaftarkan!`,
          `Account for "${fullName.trim()}" (${email.trim()}, age ${parsedAge}) registered successfully!`
        )
      );
    }
  };

  return (
    <div className="p-5 sm:p-6 bg-white text-slate-900 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <div className="text-sm font-bold text-slate-900">
            {tx("Portal Karyawan — Registrasi Akun", "Employee Portal — Account Registration")}
          </div>
          <div className="text-xs text-slate-500">
            {tx("Build aktif: ", "Active build: ")}
            <span className={sprint === 1 ? "font-semibold text-emerald-700" : "font-semibold text-rose-600"}>
              {sprint === 1
                ? "Sprint 1 (Clean Baseline)"
                : tx("Sprint 2 (Buggy Build — Cari 5 Bug!)", "Sprint 2 (Buggy Build — Find 5 Bugs!)")}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          {tx("Reset Form", "Reset Form")}
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="reg-name" className="block font-medium text-slate-700 mb-1">
              {tx("Nama Lengkap", "Full Name")}
            </label>
            <input
              id="reg-name"
              data-testid="sandbox-reg-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3 py-2 rounded border border-slate-300 bg-white text-slate-900"
            />
          </div>
          <div>
            <label htmlFor="reg-age" className="block font-medium text-slate-700 mb-1">
              {tx("Umur (Tahun)", "Age (Years)")}
            </label>
            <input
              id="reg-age"
              data-testid="sandbox-reg-age"
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full px-3 py-2 rounded border border-slate-300 bg-white text-slate-900 font-mono"
            />
          </div>
        </div>

        <div>
          <label htmlFor="reg-email" className="block font-medium text-slate-700 mb-1">
            {tx("Alamat Email", "Email Address")}
          </label>
          <input
            id="reg-email"
            data-testid="sandbox-reg-email"
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@domain.com"
            className="w-full px-3 py-2 rounded border border-slate-300 bg-white text-slate-900"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="reg-pass" className="block font-medium text-slate-700 mb-1">
              {tx("Password (min. 8 karakter)", "Password (min. 8 chars)")}
            </label>
            <input
              id="reg-pass"
              data-testid="sandbox-reg-pass"
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 rounded border border-slate-300 bg-white text-slate-900 font-mono"
            />
          </div>
          <div>
            <label htmlFor="reg-confirm" className="block font-medium text-slate-700 mb-1">
              {tx("Konfirmasi Password", "Confirm Password")}
            </label>
            <input
              id="reg-confirm"
              data-testid="sandbox-reg-confirm"
              type="text"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-3 py-2 rounded border border-slate-300 bg-white text-slate-900 font-mono"
            />
          </div>
        </div>

        <label className="flex items-center gap-2 pt-1 cursor-pointer select-none text-slate-700">
          <input
            type="checkbox"
            data-testid="sandbox-reg-terms"
            checked={agreeTerms}
            onChange={(e) => setAgreeTerms(e.target.checked)}
            className="w-4 h-4 accent-blue-600"
          />
          <span>
            {tx(
              "Saya menyetujui Syarat & Ketentuan Portal Karyawan.",
              "I agree to the Employee Portal Terms & Conditions."
            )}
          </span>
        </label>

        {errors.length > 0 && (
          <div className="rounded p-3 bg-rose-50 border border-rose-200 text-rose-700 space-y-1">
            {errors.map((err, idx) => (
              <div key={idx} className="flex items-start gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{err}</span>
              </div>
            ))}
          </div>
        )}

        {submittedMsg && (
          <div className="rounded p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{submittedMsg}</span>
          </div>
        )}

        <button
          type="submit"
          data-testid="sandbox-reg-submit"
          className="w-full py-2.5 rounded bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer transition-colors"
        >
          {tx("Daftar Akun Sekarang", "Register Account")}
        </button>
      </form>
    </div>
  );
}
