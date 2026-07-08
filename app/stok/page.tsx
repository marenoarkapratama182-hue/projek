"use client";

import Link from "next/link";
import { useState } from "react";

export default function StokPage() {
  const [movements, setMovements] = useState([
    { id: 1, product: "Kopi Gula Aren", type: "Stok Masuk", qty: 20, desc: "Restock PO-2026-001", date: "2026-07-06 09:00" },
    { id: 2, product: "Roti Bakar Cokelat", type: "Stok Keluar", qty: 2, desc: "Penjualan INV-2026-0002", date: "2026-07-06 10:15" },
    { id: 3, product: "Es Teh Manis", type: "Penyesuaian", qty: -5, desc: "Stok Opname - Gelas Pecah", date: "2026-07-05 17:00" },
  ]);

  const [showModal, setShowModal] = useState(false);

  const handleAdjustment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const product = formData.get("product") as string;
    const qty = parseInt(formData.get("qty") as string, 10);
    const desc = formData.get("desc") as string;

    const newMovement = {
      id: Date.now(),
      product,
      type: "Penyesuaian",
      qty,
      desc,
      date: new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })
    };

    setMovements([newMovement, ...movements]);
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Mutasi Stok & Gudang</h1>
            <p className="text-zinc-400 text-sm mt-1">Pantau riwayat pergerakan stok barang masuk, keluar, dan penyesuaian (Stock Adjustment).</p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/dashboard"
              className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-2 text-sm font-semibold text-zinc-300 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <button 
              onClick={() => setShowModal(true)}
              className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-semibold text-black hover:bg-teal-400 transition-all cursor-pointer"
            >
              + Penyesuaian Stok
            </button>
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/20 backdrop-blur-sm">
          <table className="w-full border-collapse text-left text-sm text-zinc-300">
            <thead className="bg-zinc-900/50 text-xs font-semibold uppercase tracking-wider text-zinc-400 border-b border-zinc-800">
              <tr>
                <th className="px-6 py-4">Waktu</th>
                <th className="px-6 py-4">Nama Produk</th>
                <th className="px-6 py-4">Jenis Mutasi</th>
                <th className="px-6 py-4 text-center">Jumlah (Qty)</th>
                <th className="px-6 py-4">Keterangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/65">
              {movements.map((m) => (
                <tr key={m.id} className="hover:bg-zinc-900/40 transition-colors">
                  <td className="px-6 py-4 text-zinc-500 font-mono text-xs">{m.date}</td>
                  <td className="px-6 py-4 font-semibold text-white">{m.product}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block rounded-full px-3 py-0.5 text-xs font-bold ${
                        m.type === "Stok Masuk"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : m.type === "Stok Keluar"
                          ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          : "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                      }`}
                    >
                      {m.type}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-center font-bold font-mono ${m.qty > 0 ? "text-emerald-400" : "text-red-400"}`}>
                    {m.qty > 0 ? `+${m.qty}` : m.qty}
                  </td>
                  <td className="px-6 py-4 text-zinc-400">{m.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal Penyesuaian Stok */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl animate-in zoom-in-95 duration-200">
              <h3 className="text-xl font-bold text-white mb-4">Penyesuaian Stok Baru</h3>
              <form onSubmit={handleAdjustment} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold uppercase">Nama Produk</label>
                  <input required name="product" type="text" placeholder="Misal: Kopi Gula Aren" className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white focus:border-teal-500 focus:outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold uppercase">Jumlah Penyesuaian (+ / -)</label>
                  <input required name="qty" type="number" placeholder="Misal: -5 atau 10" className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white focus:border-teal-500 focus:outline-none" />
                  <p className="text-[10px] text-zinc-500">Gunakan tanda minus (-) untuk mengurangi stok. Misal: -5 untuk barang rusak.</p>
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold uppercase">Keterangan / Alasan</label>
                  <input required name="desc" type="text" placeholder="Misal: Barang Rusak / Selisih Gudang" className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white focus:border-teal-500 focus:outline-none" />
                </div>
                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 rounded-xl border border-zinc-800 bg-zinc-900/50 py-3 text-sm font-bold text-white hover:bg-zinc-800 transition-all cursor-pointer">Batal</button>
                  <button type="submit" className="flex-1 rounded-xl bg-teal-500 py-3 text-sm font-bold text-black hover:bg-teal-400 transition-all shadow-lg shadow-teal-500/10 cursor-pointer">Simpan Penyesuaian</button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
