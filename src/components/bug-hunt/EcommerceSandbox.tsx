"use client";

import React, { useState } from "react";
import { RotateCcw, Trash2, Plus, CheckCircle2, AlertCircle, Tag } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

const CATALOG = [
  { id: "kb-tkl", name: "Mechanical Keyboard TKL", price: 450000 },
  { id: "mousepad", name: "Deskmat Nusantara XL", price: 50000 },
  { id: "mouse", name: "Wireless Ergonomic Mouse", price: 250000 },
];

const PROMOS: Record<string, number> = {
  HEMAT500: 500000,
  DISKON50: 50000,
};

function formatRp(val: number): string {
  const neg = val < 0 ? "-" : "";
  return `${neg}Rp ${Math.abs(val).toLocaleString("id-ID")}`;
}

export function EcommerceSandbox({ sprint }: { sprint: 1 | 2 }) {
  const { tx } = useLanguage();
  const [items, setItems] = useState<CartItem[]>([
    { id: "kb-tkl", name: "Mechanical Keyboard TKL", price: 450000, qty: 1 },
  ]);
  const [promoInput, setPromoInput] = useState("HEMAT500");
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [checkoutMsg, setCheckoutMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleReset = () => {
    setItems([{ id: "kb-tkl", name: "Mechanical Keyboard TKL", price: 450000, qty: 1 }]);
    setPromoInput("HEMAT500");
    setAppliedPromo(null);
    setPromoMsg(null);
    setCheckoutMsg(null);
  };

  const addProduct = (prod: (typeof CATALOG)[number]) => {
    setCheckoutMsg(null);
    setItems((prev) => {
      const existing = prev.find((i) => i.id === prod.id);
      if (existing) {
        return prev.map((i) => (i.id === prod.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...prod, qty: 1 }];
    });
  };

  const changeQty = (id: string, delta: number) => {
    setCheckoutMsg(null);
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextQty = sprint === 1 ? Math.max(1, item.qty + delta) : item.qty + delta;
        return { ...item, qty: nextQty };
      })
    );
  };

  const removeItem = (id: string) => {
    setCheckoutMsg(null);
    setItems((prev) => {
      const next = prev.filter((item) => item.id !== id);
      if (sprint === 1 && next.length === 0) {
        setAppliedPromo(null);
        setPromoMsg(null);
      }
      return next;
    });
  };

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutMsg(null);
    const code = promoInput.trim().toUpperCase();
    if (PROMOS[code]) {
      setAppliedPromo({ code, discount: PROMOS[code] });
      setPromoMsg({
        ok: true,
        text: tx(
          `Kode promo ${code} aktif (-${formatRp(PROMOS[code])}).`,
          `Promo code ${code} applied (-${formatRp(PROMOS[code])}).`
        ),
      });
    } else {
      setPromoMsg({
        ok: false,
        text: tx(
          "Kode promo tidak valid. Coba: HEMAT500 atau DISKON50.",
          "Invalid promo code. Try: HEMAT500 or DISKON50."
        ),
      });
    }
  };

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping =
    items.length === 0
      ? 0
      : sprint === 1
      ? subtotal >= 500000
        ? 0
        : 25000
      : subtotal > 500000
      ? 0
      : 25000;

  const discount = appliedPromo?.discount ?? 0;
  const rawTotal = subtotal + shipping - discount;
  const total = sprint === 1 ? Math.max(0, rawTotal) : rawTotal;

  const handleCheckout = () => {
    if (sprint === 1 && items.length === 0) {
      setCheckoutMsg({
        ok: false,
        text: tx(
          "Keranjang kosong! Tambahkan minimal 1 produk sebelum checkout.",
          "Cart is empty! Add at least 1 product before checking out."
        ),
      });
      return;
    }
    setCheckoutMsg({
      ok: true,
      text: tx(
        `Pesanan berhasil dibuat! Total tagihan: ${formatRp(total)} (${items.length} jenis produk).`,
        `Order placed successfully! Total billed: ${formatRp(total)} (${items.length} product types).`
      ),
    });
  };

  return (
    <div className="p-5 sm:p-6 bg-white text-slate-900 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <div className="text-sm font-bold text-slate-900">Nusantara Gear Store</div>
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
          Reset Cart
        </button>
      </div>

      <div className="space-y-1.5">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          {tx("Tambah Produk ke Keranjang:", "Add Product to Cart:")}
        </div>
        <div className="flex flex-wrap gap-2">
          {CATALOG.map((prod) => (
            <button
              key={prod.id}
              type="button"
              onClick={() => addProduct(prod)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 cursor-pointer"
            >
              <Plus className="w-3 h-3 text-blue-600" />
              <span>{prod.name}</span>
              <span className="font-mono text-[11px] text-slate-500">({formatRp(prod.price)})</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {items.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500 rounded border border-dashed border-slate-300 bg-slate-50">
            {tx("Keranjang belanja kosong (0 item).", "Shopping cart is empty (0 items).")}
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-2 p-3 rounded border border-slate-200 bg-slate-50"
            >
              <div>
                <div className="text-xs font-semibold text-slate-900">{item.name}</div>
                <div className="text-[11px] text-slate-500 font-mono">{formatRp(item.price)} / unit</div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => changeQty(item.id, -1)}
                  data-testid={`cart-dec-${item.id}`}
                  aria-label={tx("Kurangi jumlah", "Decrease quantity")}
                  className="w-7 h-7 rounded border border-slate-300 bg-white text-slate-700 font-bold text-sm cursor-pointer hover:bg-slate-100"
                >
                  −
                </button>
                <span className="font-mono text-xs w-7 text-center font-semibold">{item.qty}</span>
                <button
                  type="button"
                  onClick={() => changeQty(item.id, 1)}
                  data-testid={`cart-inc-${item.id}`}
                  aria-label={tx("Tambah jumlah", "Increase quantity")}
                  className="w-7 h-7 rounded border border-slate-300 bg-white text-slate-700 font-bold text-sm cursor-pointer hover:bg-slate-100"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  data-testid={`cart-remove-${item.id}`}
                  aria-label={tx("Hapus item", "Remove item")}
                  className="p-1.5 rounded text-rose-600 hover:bg-rose-50 cursor-pointer ml-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={applyPromo} className="space-y-1.5">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              data-testid="cart-promo-input"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder={tx("Kode promo: HEMAT500 / DISKON50", "Promo code: HEMAT500 / DISKON50")}
              className="w-full pl-8 pr-3 py-2 text-xs font-mono rounded border border-slate-300 bg-white text-slate-900"
            />
          </div>
          <button
            type="submit"
            data-testid="cart-promo-apply"
            className="px-4 py-2 text-xs font-semibold rounded bg-slate-900 hover:bg-slate-800 text-white cursor-pointer"
          >
            {tx("Terapkan Promo", "Apply Promo")}
          </button>
        </div>
        {promoMsg && (
          <div className={`text-[11px] ${promoMsg.ok ? "text-emerald-700" : "text-rose-600"}`}>
            {promoMsg.text}
          </div>
        )}
      </form>

      <div className="border-t border-slate-200 pt-3 space-y-1.5 text-xs">
        <div className="flex justify-between text-slate-600">
          <span>Subtotal</span>
          <span className="font-mono">{formatRp(subtotal)}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>
            {tx("Ongkos Kirim", "Shipping Fee")}{" "}
            {subtotal >= 500000 && shipping === 0 ? tx("(Gratis Ongkir)", "(Free Shipping)") : ""}
          </span>
          <span className="font-mono">{formatRp(shipping)}</span>
        </div>
        {appliedPromo && (
          <div className="flex justify-between text-emerald-700">
            <span>
              {tx("Potongan Promo", "Promo Discount")} ({appliedPromo.code})
            </span>
            <span className="font-mono">- {formatRp(discount)}</span>
          </div>
        )}
        <div className="flex justify-between text-sm font-bold text-slate-900 pt-1.5 border-t border-slate-200">
          <span>{tx("Total Bayar", "Total")}</span>
          <span className={`font-mono ${total < 0 ? "text-rose-600" : "text-slate-900"}`} data-testid="cart-total">
            {formatRp(total)}
          </span>
        </div>
      </div>

      {checkoutMsg && (
        <div
          className={`rounded p-3 text-xs flex items-start gap-2 ${
            checkoutMsg.ok
              ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
              : "bg-rose-50 border border-rose-200 text-rose-700"
          }`}
        >
          {checkoutMsg.ok ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          )}
          <span>{checkoutMsg.text}</span>
        </div>
      )}

      <button
        type="button"
        onClick={handleCheckout}
        data-testid="cart-checkout-btn"
        className="w-full py-2.5 rounded bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer transition-colors"
      >
        {tx("Checkout Sekarang", "Checkout Now")}
      </button>
    </div>
  );
}
