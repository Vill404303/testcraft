"use client";

import React, { useEffect, useRef, useState } from "react";
import { Cpu, CheckCircle2, Copy, Check, RefreshCw, Loader2 } from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { useLanguage } from "@/context/LanguageContext";

interface ChallengeMeta {
  id: string;
  title: string;
  tag: string;
  xpReward: number;
  goal: string;
  snippet: string;
}

function ShadowDomWidget({ easyMode, isEn }: { easyMode: boolean; isEn: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const shadow = host.shadowRoot ?? host.attachShadow({ mode: "open" });
    const labelWaiting = isEn ? "Shadow Root Status: <strong>Waiting for click</strong>" : "Status Shadow Root: <strong>Menunggu klik</strong>";
    const labelActive = isEn ? 'Shadow Root Status: <span class="status">Active ✓</span>' : 'Status Shadow Root: <span class="status">Aktif ✓</span>';
    const btnText = isEn ? "Activate Shadow Rune" : "Aktifkan Rune Shadow";

    shadow.innerHTML = `
      <style>
        .box { font-family: system-ui, sans-serif; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px; border-radius: 6px; border: 1px solid #cbd5e1; background: #f8fafc; color: #0f172a; font-size: 12px; }
        button { background: #1e293b; color: #fff; border: none; padding: 7px 12px; border-radius: 5px; font-size: 12px; font-weight: 600; cursor: pointer; }
        button:hover { background: #334155; }
        .status { font-family: monospace; color: #059669; font-weight: 600; }
      </style>
      <div class="box">
        <span id="shadow-status">${labelWaiting}</span>
        <button ${easyMode ? 'data-testid="shadow-activate-btn"' : ""}>${btnText}</button>
      </div>
    `;
    const btn = shadow.querySelector("button");
    const status = shadow.querySelector("#shadow-status");
    const onClick = () => {
      if (status) {
        status.innerHTML = labelActive;
      }
    };
    btn?.addEventListener("click", onClick);
    return () => {
      btn?.removeEventListener("click", onClick);
    };
  }, [easyMode, isEn]);

  return <div id="testcraft-shadow-host" ref={hostRef} />;
}

export default function AutomationLabPage() {
  const { lang, tx } = useLanguage();
  const isEn = lang === "en";
  const { progress, toggleAutomationChallenge } = useProgress();
  const [easyMode, setEasyMode] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [dynamicId, setDynamicId] = useState("dyn-btn-4821");
  const [dynamicClicks, setDynamicClicks] = useState(0);
  const [ajaxState, setAjaxState] = useState<"idle" | "loading" | "ready">("idle");
  const [flakyAttempts, setFlakyAttempts] = useState(0);
  const [overlappedVal, setOverlappedVal] = useState("");

  const challenges: ChallengeMeta[] = [
    {
      id: "dynamic-id",
      title: "1. Dynamic ID Button",
      tag: "Locator Strategy",
      xpReward: 60,
      goal: tx(
        "ID elemen berubah setiap klik/reload. Latih locator menggunakan Role/Text atau data-testid, bukan #id.",
        "Element ID regenerates on every click/reload. Practice Role/Text or data-testid locators instead of #id."
      ),
      snippet: `// Avoid: page.locator('#btn-93821')
await page.getByRole('button', { name: '${isEn ? "Confirm Dynamic Action" : "Konfirmasi Aksi Dinamis"}' }).click();`,
    },
    {
      id: "ajax-delay",
      title: "2. AJAX Delayed Element",
      tag: "Explicit Wait",
      xpReward: 70,
      goal: tx(
        "Data baru muncul setelah 2 detik. Gunakan auto-retrying assertion, hindari waitForTimeout()!",
        "Content renders after 2 seconds. Use auto-retrying assertions instead of hard waitForTimeout()!"
      ),
      snippet: `await page.getByRole('button', { name: '${isEn ? "Load Async Data" : "Muat Data Async"}' }).click();
await expect(page.getByText('${isEn ? "Server Data Ready!" : "Data Server Siap!"}')).toBeVisible({ timeout: 5000 });`,
    },
    {
      id: "flaky-button",
      title: "3. Flaky Retry Action",
      tag: "Anti-Flaky",
      xpReward: 70,
      goal: tx(
        "2 klik pertama mengembalikan status 'Server Sibuk', klik ke-3 baru berhasil. Latih polling/retry assertion.",
        "First 2 clicks return 'Server Busy'; the 3rd click succeeds. Practice polling/retry assertions."
      ),
      snippet: `await expect(async () => {
  await page.getByRole('button', { name: '${isEn ? "Submit Transaction" : "Kirim Transaksi"}' }).click();
  await expect(page.getByText('${isEn ? "Transaction Succeeded" : "Transaksi Berhasil"}')).toBeVisible();
}).toPass();`,
    },
    {
      id: "overlapped-element",
      title: "4. Overlapped / Scrollable Target",
      tag: "Viewport & Scroll",
      xpReward: 60,
      goal: tx(
        "Input di bawah sebagian tertutup kotak scroll. Latih scrollIntoViewIfNeeded() sebelum mengisi input.",
        "Input below sits outside the visible scroll viewport. Practice scrollIntoViewIfNeeded() before typing."
      ),
      snippet: `const input = page.getByPlaceholder('${isEn ? "Enter verification code..." : "Ketik kode verifikasi..."}');
await input.scrollIntoViewIfNeeded();
await input.fill('QA-2026');`,
    },
    {
      id: "shadow-dom",
      title: "5. Open Shadow DOM Component",
      tag: "Complex DOM",
      xpReward: 80,
      goal: tx(
        "Tombol berada di dalam Shadow Root. Playwright menembus open Shadow DOM secara native.",
        "Button lives inside an open Shadow Root. Playwright pierces open Shadow DOM natively."
      ),
      snippet: `await page.locator('#testcraft-shadow-host')
  .getByRole('button', { name: '${isEn ? "Activate Shadow Rune" : "Aktifkan Rune Shadow"}' })
  .click();`,
    },
    {
      id: "nested-iframe",
      title: "6. Embedded Iframe Target",
      tag: "Complex DOM",
      xpReward: 80,
      goal: tx(
        "Tombol berada di dalam <iframe>. Gunakan frameLocator() di Playwright atau switchTo().frame() di Selenium.",
        "Button sits inside an <iframe>. Use frameLocator() in Playwright or switchTo().frame() in Selenium."
      ),
      snippet: `const frame = page.frameLocator('iframe[title="TestCraft Iframe Sandbox"]');
await frame.getByRole('button', { name: '${isEn ? "Verify Inside Iframe" : "Verifikasi Dalam Iframe"}' }).click();`,
    },
  ];

  const iframeDoc = `
    <!doctype html>
    <html>
      <body style="margin:0;padding:12px;font-family:system-ui,sans-serif;background:#f8fafc;color:#0f172a;display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:12px;">
        <span id="msg">${isEn ? "Inside &lt;iframe&gt;: <strong>Not clicked</strong>" : "Di dalam &lt;iframe&gt;: <strong>Belum diklik</strong>"}</span>
        <button ${easyMode ? 'data-testid="iframe-verify-btn"' : ""} onclick="document.getElementById('msg').innerHTML='${
    isEn ? "Inside &lt;iframe&gt;: <strong style=color:#059669>Verified ✓</strong>" : "Di dalam &lt;iframe&gt;: <strong style=color:#059669>Terverifikasi ✓</strong>"
  }'" style="background:#2563eb;color:white;border:none;padding:7px 12px;border-radius:5px;font-weight:600;cursor:pointer;font-size:12px;">${
    isEn ? "Verify Inside Iframe" : "Verifikasi Dalam Iframe"
  }</button>
      </body>
    </html>
  `;

  const triggerAjax = () => {
    setAjaxState("loading");
    setTimeout(() => setAjaxState("ready"), 2000);
  };

  const copySnippet = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest font-rpg" style={{ color: "var(--gold)" }}>
            05 · Golem Foundry — Automation Practice Lab
          </div>
          <h1 className="font-rpg text-2xl sm:text-3xl font-bold mt-1">
            {tx(
              "Arena Latihan Locator & Anti-Flaky (Playwright / Cypress / Selenium)",
              "Resilient Locator & Anti-Flaky Lab (Playwright / Cypress / Selenium)"
            )}
          </h1>
          <p className="text-sm mt-1.5 max-w-2xl" style={{ color: "var(--text-muted)" }}>
            {tx(
              "Arahkan script automation lokalmu ke halaman ini untuk menaklukkan 6 rintangan DOM nyata di industri. Gunakan toggle Easy vs Hard untuk melatih ketangguhan locator!",
              "Point your local automation scripts at this page to conquer 6 real-world DOM obstacles. Toggle Easy vs Hard mode to test your locator resilience!"
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div
            className="flex items-center p-1 rounded text-xs"
            style={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)" }}
          >
            <button
              type="button"
              onClick={() => setEasyMode(true)}
              data-testid="mode-easy-btn"
              className="px-3 py-1.5 rounded font-medium cursor-pointer"
              style={{
                backgroundColor: easyMode ? "var(--arcane-soft)" : "transparent",
                color: easyMode ? "var(--arcane)" : "var(--text-muted)",
              }}
            >
              Easy (data-testid)
            </button>
            <button
              type="button"
              onClick={() => setEasyMode(false)}
              data-testid="mode-hard-btn"
              className="px-3 py-1.5 rounded font-medium cursor-pointer"
              style={{
                backgroundColor: !easyMode ? "var(--crimson-soft)" : "transparent",
                color: !easyMode ? "var(--crimson)" : "var(--text-muted)",
              }}
            >
              {tx("Hard (Tanpa testid)", "Hard (No testid)")}
            </button>
          </div>

          <div className="rpg-card rounded-lg px-3.5 py-2 text-xs">
            <span style={{ color: "var(--text-muted)" }}>{tx("Selesai: ", "Done: ")}</span>
            <span className="font-code font-bold" style={{ color: "var(--gold)" }}>
              {progress.completedAutomation.length}/{challenges.length}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {challenges.map((ch) => {
          const done = progress.completedAutomation.includes(ch.id);
          return (
            <section key={ch.id} className="rpg-card rounded-lg overflow-hidden flex flex-col justify-between">
              <div className="p-5 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4" style={{ color: "var(--gold)" }} />
                      <h2 className="font-rpg text-base font-bold">{ch.title}</h2>
                    </div>
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {ch.goal}
                    </p>
                  </div>
                  <span
                    className="font-code text-[10px] px-2 py-0.5 rounded shrink-0"
                    style={{ backgroundColor: "var(--gold-soft)", color: "var(--gold)" }}
                  >
                    {ch.tag}
                  </span>
                </div>

                <div className="rounded-md p-4 bg-white text-slate-900 border border-slate-200 space-y-2.5 text-xs">
                  {ch.id === "dynamic-id" && (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-mono text-[11px] text-slate-500">
                          Current DOM ID: <strong className="text-rose-600">#{dynamicId}</strong>
                        </div>
                        <div className="text-slate-700 mt-0.5">
                          {tx(`Jumlah klik berhasil: ${dynamicClicks}`, `Successful clicks: ${dynamicClicks}`)}
                        </div>
                      </div>
                      <button
                        id={dynamicId}
                        type="button"
                        {...(easyMode ? { "data-testid": "dynamic-action-btn" } : {})}
                        onClick={() => {
                          setDynamicClicks((c) => c + 1);
                          setDynamicId(`dyn-btn-${Math.floor(1000 + Math.random() * 8999)}`);
                        }}
                        className="px-3 py-2 rounded bg-slate-900 hover:bg-slate-800 text-white font-semibold cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        {tx("Konfirmasi Aksi Dinamis", "Confirm Dynamic Action")}
                      </button>
                    </div>
                  )}

                  {ch.id === "ajax-delay" && (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        {...(easyMode ? { "data-testid": "ajax-load-btn" } : {})}
                        onClick={triggerAjax}
                        className="px-3 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer"
                      >
                        {tx("Muat Data Async", "Load Async Data")}
                      </button>
                      <div>
                        {ajaxState === "idle" && (
                          <span className="text-slate-500">{tx("Belum dimuat.", "Not loaded yet.")}</span>
                        )}
                        {ajaxState === "loading" && (
                          <span className="inline-flex items-center gap-1.5 text-amber-700 font-medium">
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            {tx("Mengambil data (2 detik)...", "Fetching data (2 seconds)...")}
                          </span>
                        )}
                        {ajaxState === "ready" && (
                          <span
                            {...(easyMode ? { "data-testid": "ajax-result" } : {})}
                            className="font-mono font-semibold text-emerald-700"
                          >
                            {tx("Data Server Siap! ✓", "Server Data Ready! ✓")}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {ch.id === "flaky-button" && (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        {...(easyMode ? { "data-testid": "flaky-submit-btn" } : {})}
                        onClick={() => setFlakyAttempts((n) => n + 1)}
                        className="px-3 py-2 rounded bg-slate-900 hover:bg-slate-800 text-white font-semibold cursor-pointer"
                      >
                        {tx("Kirim Transaksi", "Submit Transaction")}
                      </button>
                      <div className="text-right">
                        {flakyAttempts === 0 && (
                          <span className="text-slate-500">{tx("Percobaan: 0", "Attempts: 0")}</span>
                        )}
                        {flakyAttempts > 0 && flakyAttempts < 3 && (
                          <span className="text-rose-600 font-medium">
                            {tx(`Server Sibuk — Coba Lagi (${flakyAttempts}/3)`, `Server Busy — Retry (${flakyAttempts}/3)`)}
                          </span>
                        )}
                        {flakyAttempts >= 3 && (
                          <span
                            {...(easyMode ? { "data-testid": "flaky-success" } : {})}
                            className="text-emerald-700 font-bold"
                          >
                            {tx("Transaksi Berhasil ✓", "Transaction Succeeded ✓")}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {ch.id === "overlapped-element" && (
                    <div className="h-24 overflow-y-auto border border-slate-200 rounded p-2.5 space-y-6 bg-slate-50">
                      <div className="text-[11px] text-slate-500">
                        {tx(
                          "↓ Scroll ke bawah di kotak ini untuk menemukan input yang tersembunyi di luar viewport...",
                          "↓ Scroll down inside this container to reach the off-viewport input..."
                        )}
                      </div>
                      <input
                        type="text"
                        value={overlappedVal}
                        onChange={(e) => setOverlappedVal(e.target.value)}
                        {...(easyMode ? { "data-testid": "overlapped-code-input" } : {})}
                        placeholder={tx("Ketik kode verifikasi...", "Enter verification code...")}
                        className="w-full px-3 py-1.5 rounded border border-slate-300 bg-white text-slate-900 font-mono"
                      />
                    </div>
                  )}

                  {ch.id === "shadow-dom" && <ShadowDomWidget easyMode={easyMode} isEn={isEn} />}

                  {ch.id === "nested-iframe" && (
                    <iframe
                      title="TestCraft Iframe Sandbox"
                      srcDoc={iframeDoc}
                      sandbox="allow-scripts"
                      className="w-full h-16 rounded border border-slate-200"
                    />
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span style={{ color: "var(--text-muted)" }}>
                      {tx("Contoh Solusi Playwright (TS):", "Playwright Solution Snippet (TS):")}
                    </span>
                    <button
                      type="button"
                      onClick={() => copySnippet(ch.id, ch.snippet)}
                      className="inline-flex items-center gap-1 cursor-pointer hover:underline"
                      style={{ color: "var(--gold)" }}
                    >
                      {copiedId === ch.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      {copiedId === ch.id ? tx("Tersalin", "Copied") : "Copy"}
                    </button>
                  </div>
                  <pre
                    className="rounded p-3 font-code text-[11px] overflow-x-auto leading-relaxed"
                    style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
                  >
                    {ch.snippet}
                  </pre>
                </div>
              </div>

              <div
                className="px-5 py-3 flex items-center justify-between gap-2 text-xs"
                style={{ backgroundColor: "var(--surface-elevated)", borderTop: "1px solid var(--border)" }}
              >
                <span className="font-code" style={{ color: "var(--gold)" }}>
                  +{ch.xpReward} XP
                </span>
                <button
                  type="button"
                  disabled={done}
                  onClick={() => toggleAutomationChallenge(ch.id, ch.xpReward)}
                  data-testid={`complete-auto-${ch.id}`}
                  className={
                    done
                      ? "inline-flex items-center gap-1.5 font-semibold"
                      : "btn-outline px-3 py-1.5 rounded text-xs font-semibold cursor-pointer"
                  }
                  style={done ? { color: "var(--emerald)" } : undefined}
                >
                  {done ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      {tx("Tantangan Selesai", "Challenge Completed")}
                    </>
                  ) : (
                    tx("Tandai Sudah Dipraktikkan", "Mark as Practiced")
                  )}
                </button>
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
