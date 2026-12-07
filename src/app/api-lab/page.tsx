"use client";

import React, { useState } from "react";
import { Radio, Send, CheckCircle2, KeyRound, Copy, Check } from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { useLanguage } from "@/context/LanguageContext";

interface ApiMission {
  id: string;
  title: string;
  description: string;
  expectedMethod: "GET" | "POST";
  expectedPath: string;
  expectedStatus: number;
  xpReward: number;
  preset: {
    method: "GET" | "POST";
    url: string;
    token: string;
    body: string;
  };
}

export default function ApiLabPage() {
  const { tx } = useLanguage();
  const { progress, completeApiMission } = useProgress();
  const [method, setMethod] = useState<"GET" | "POST">("GET");
  const [url, setUrl] = useState("/api/sandbox/books");
  const [token, setToken] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedCurl, setCopiedCurl] = useState(false);

  const [response, setResponse] = useState<{
    status: number;
    durationMs: number;
    json: string;
  } | null>(null);

  const apiMissions: ApiMission[] = [
    {
      id: "api-get-books",
      title: tx("1. Positive Test — GET Daftar Buku QA", "1. Positive Test — GET QA Books List"),
      description: tx(
        "Kirim GET ke /api/sandbox/books dan pastikan server membalas HTTP 200 OK.",
        "Send a GET request to /api/sandbox/books and verify the server responds with HTTP 200 OK."
      ),
      expectedMethod: "GET",
      expectedPath: "/api/sandbox/books",
      expectedStatus: 200,
      xpReward: 70,
      preset: { method: "GET", url: "/api/sandbox/books", token: "", body: "" },
    },
    {
      id: "api-post-unauth",
      title: tx("2. Security Negative Test — POST Tanpa Token", "2. Security Negative Test — POST Without Token"),
      description: tx(
        "Kirim POST ke /api/sandbox/books tanpa Authorization Bearer Token — pastikan server menolak dengan 401 Unauthorized!",
        "Send a POST to /api/sandbox/books without an Authorization Bearer Token — verify it rejects with 401 Unauthorized!"
      ),
      expectedMethod: "POST",
      expectedPath: "/api/sandbox/books",
      expectedStatus: 401,
      xpReward: 80,
      preset: {
        method: "POST",
        url: "/api/sandbox/books",
        token: "",
        body: JSON.stringify({ title: "Testing Without Token", topic: "Security" }, null, 2),
      },
    },
    {
      id: "api-auth-login",
      title: tx("3. Auth Flow — Dapatkan Bearer Token", "3. Auth Flow — Obtain Bearer Token"),
      description: tx(
        "Kirim POST ke /api/sandbox/auth dengan username 'qa_apprentice' & password 'testcraft123' untuk memperoleh token (200 OK).",
        "Send POST to /api/sandbox/auth with username 'qa_apprentice' & password 'testcraft123' to receive a Bearer token (200 OK)."
      ),
      expectedMethod: "POST",
      expectedPath: "/api/sandbox/auth",
      expectedStatus: 200,
      xpReward: 80,
      preset: {
        method: "POST",
        url: "/api/sandbox/auth",
        token: "",
        body: JSON.stringify({ username: "qa_apprentice", password: "testcraft123" }, null, 2),
      },
    },
    {
      id: "api-post-created",
      title: tx("4. Authenticated Create — POST Buku Baru (201)", "4. Authenticated Create — POST New Book (201)"),
      description: tx(
        "Gunakan Bearer Token dari Misi #3 pada header Authorization lalu kirim POST valid ke /api/sandbox/books hingga mendapat 201 Created.",
        "Attach the Bearer Token from Mission #3 in Authorization header and POST a valid book to /api/sandbox/books to get 201 Created."
      ),
      expectedMethod: "POST",
      expectedPath: "/api/sandbox/books",
      expectedStatus: 201,
      xpReward: 100,
      preset: {
        method: "POST",
        url: "/api/sandbox/books",
        token: "tc_sandbox_bearer_2026",
        body: JSON.stringify({ title: "API Automation Guide", topic: "API Testing", level: "Intermediate" }, null, 2),
      },
    },
  ];

  const loadPreset = (m: ApiMission) => {
    setMethod(m.preset.method);
    setUrl(m.preset.url);
    setToken(m.preset.token);
    setBody(m.preset.body);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUrl = url.trim();
    if (
      !trimmedUrl.startsWith("/api/sandbox/") ||
      trimmedUrl.startsWith("//") ||
      trimmedUrl.includes("..")
    ) {
      setResponse({
        status: 400,
        durationMs: 0,
        json: JSON.stringify(
          {
            status: "blocked",
            message: tx(
              "Arcane Relay hanya mengizinkan endpoint lokal '/api/sandbox/*' demi keamanan browser & token.",
              "Arcane Relay only allows local '/api/sandbox/*' endpoints for browser & token safety."
            ),
          },
          null,
          2
        ),
      });
      return;
    }

    setLoading(true);
    const start = performance.now();
    try {
      const headers: Record<string, string> = {};
      if (method === "POST") {
        headers["Content-Type"] = "application/json";
      }
      if (token.trim()) {
        headers["Authorization"] = `Bearer ${token.trim()}`;
      }

      const res = await fetch(trimmedUrl, {
        method,
        headers,
        body: method === "POST" ? body : undefined,
      });
      const elapsed = Math.round(performance.now() - start);
      const data = await res.json();

      if (trimmedUrl.startsWith("/api/sandbox/auth") && res.status === 200 && typeof data?.token === "string") {
        setToken(data.token);
      }

      setResponse({
        status: res.status,
        durationMs: elapsed,
        json: JSON.stringify(data, null, 2),
      });

      for (const m of apiMissions) {
        if (
          method === m.expectedMethod &&
          trimmedUrl.startsWith(m.expectedPath) &&
          res.status === m.expectedStatus
        ) {
          completeApiMission(m.id, m.xpReward);
        }
      }
    } catch (err) {
      setResponse({
        status: 0,
        durationMs: Math.round(performance.now() - start),
        json: JSON.stringify({ error: String(err) }, null, 2),
      });
    } finally {
      setLoading(false);
    }
  };

  const copyCurl = () => {
    const authPart = token.trim() ? ` -H "Authorization: Bearer ${token.trim()}"` : "";
    const bodyPart =
      method === "POST" && body.trim()
        ? ` -H "Content-Type: application/json" -d '${body.replace(/\s+/g, " ")}'`
        : "";
    const cmd = `curl -X ${method} "${window.location.origin}${url}"${authPart}${bodyPart}`;
    navigator.clipboard.writeText(cmd);
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 1800);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest font-rpg" style={{ color: "var(--sapphire)" }}>
            04 · Arcane Relay — Real REST API Sandbox
          </div>
          <h1 className="font-rpg text-2xl sm:text-3xl font-bold mt-1">
            {tx("Latihan API Testing Langsung & via Postman", "Live REST API Testing In-Browser & via Postman")}
          </h1>
          <p className="text-sm mt-1.5 max-w-2xl" style={{ color: "var(--text-muted)" }}>
            {tx(
              "Endpoint di bawah adalah REST API nyata. Kamu bisa mengujinya lewat Mini Client di sini, atau salin perintah curl / URL ke Postman & Playwright API!",
              "These endpoints are real live REST APIs. Test them right here in the Mini Client, or copy the cURL command / URL into Postman & Playwright API!"
            )}
          </p>
        </div>

        <div className="rpg-card rounded-lg px-4 py-3 text-xs shrink-0">
          <div style={{ color: "var(--text-muted)" }}>{tx("Misi API Selesai", "API Missions Done")}</div>
          <div className="font-code text-base font-bold mt-0.5" style={{ color: "var(--sapphire)" }}>
            {progress.completedApiMissions.length} / {apiMissions.length}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 space-y-3">
          <div className="font-rpg text-sm font-bold uppercase tracking-wider" style={{ color: "var(--gold)" }}>
            {tx("Daftar Misi Pengujian API", "API Testing Missions")}
          </div>
          {apiMissions.map((m) => {
            const done = progress.completedApiMissions.includes(m.id);
            return (
              <div
                key={m.id}
                className="rpg-card rounded-lg p-4 space-y-2.5 text-xs"
                style={{ borderColor: done ? "rgba(52,168,118,0.45)" : "var(--border)" }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-semibold text-sm">{m.title}</div>
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: "var(--emerald)" }} />
                  ) : (
                    <span className="font-code text-[11px] shrink-0" style={{ color: "var(--gold)" }}>
                      +{m.xpReward} XP
                    </span>
                  )}
                </div>
                <p className="leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {m.description}
                </p>
                <div className="flex items-center justify-between pt-1">
                  <span className="font-code text-[11px]" style={{ color: "var(--sapphire)" }}>
                    Expected: HTTP {m.expectedStatus}
                  </span>
                  <button
                    type="button"
                    onClick={() => loadPreset(m)}
                    className="btn-outline px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer"
                  >
                    {tx("Muat ke Client →", "Load into Client →")}
                  </button>
                </div>
              </div>
            );
          })}
        </section>

        <section className="lg:col-span-7 rpg-card rpg-card-ornate rounded-lg p-5 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3" style={{ borderBottom: "1px solid var(--border)" }}>
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4" style={{ color: "var(--sapphire)" }} />
              <span className="font-rpg text-base font-bold">Arcane Relay Client</span>
            </div>
            <button
              type="button"
              onClick={copyCurl}
              className="btn-outline px-2.5 py-1 rounded text-[11px] cursor-pointer inline-flex items-center gap-1.5"
            >
              {copiedCurl ? <Check className="w-3.5 h-3.5" style={{ color: "var(--emerald)" }} /> : <Copy className="w-3.5 h-3.5" />}
              {copiedCurl ? tx("Tersalin!", "Copied!") : "Copy cURL"}
            </button>
          </div>

          <form onSubmit={handleSend} className="space-y-3 text-xs">
            <div className="flex gap-2">
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value as "GET" | "POST")}
                data-testid="api-method-select"
                className="px-3 py-2 rounded font-code font-bold"
                style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--gold)" }}
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
              </select>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                data-testid="api-url-input"
                className="flex-1 px-3 py-2 rounded font-code"
                style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
              />
              <button
                type="submit"
                disabled={loading}
                data-testid="api-send-btn"
                className="btn-gold px-4 py-2 rounded font-semibold cursor-pointer inline-flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                {loading ? tx("Mengirim...", "Sending...") : tx("Kirim", "Send")}
              </button>
            </div>

            <div>
              <label htmlFor="api-token" className="block text-[11px] mb-1 flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
                <KeyRound className="w-3 h-3" />
                {tx("Authorization: Bearer Token (Opsional)", "Authorization: Bearer Token (Optional)")}
              </label>
              <input
                id="api-token"
                type="text"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder={tx(
                  "Kosongkan untuk test 401, atau isi token dari /api/sandbox/auth",
                  "Leave empty to test 401, or paste token from /api/sandbox/auth"
                )}
                className="w-full px-3 py-2 rounded font-code"
                style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
              />
            </div>

            {method === "POST" && (
              <div>
                <label htmlFor="api-body" className="block text-[11px] mb-1" style={{ color: "var(--text-muted)" }}>
                  Request Body (JSON)
                </label>
                <textarea
                  id="api-body"
                  rows={5}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full px-3 py-2 rounded font-code text-xs"
                  style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
                />
              </div>
            )}
          </form>

          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold" style={{ color: "var(--text-muted)" }}>
                Response Output
              </span>
              {response && (
                <div className="flex items-center gap-2 font-code">
                  <span
                    className="px-2 py-0.5 rounded font-bold"
                    data-testid="api-response-status"
                    style={{
                      backgroundColor:
                        response.status >= 200 && response.status < 300
                          ? "var(--emerald-soft)"
                          : response.status >= 400
                          ? "var(--crimson-soft)"
                          : "var(--amber-soft)",
                      color:
                        response.status >= 200 && response.status < 300
                          ? "var(--emerald)"
                          : response.status >= 400
                          ? "var(--crimson)"
                          : "var(--amber)",
                    }}
                  >
                    HTTP {response.status}
                  </span>
                  <span style={{ color: "var(--text-muted)" }}>{response.durationMs} ms</span>
                </div>
              )}
            </div>

            <pre
              className="rounded p-4 font-code text-xs overflow-x-auto min-h-[160px]"
              style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
            >
              {response
                ? response.json
                : tx(
                    "// Klik 'Kirim' untuk melihat JSON response dan HTTP Status Code di sini.",
                    "// Click 'Send' to inspect the JSON response and HTTP Status Code here."
                  )}
            </pre>
          </div>
        </section>
      </div>
    </main>
  );
}
