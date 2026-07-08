"use client";

import Link from "next/link";
import { useState } from "react";

export default function LaporanPage() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  const reports = [
    { title: "Laporan Penjualan Harian", type: "Penjualan", desc: "Statistik omzet, total transaksi, dan produk terlaris hari ini." },
    { title: "Laporan Laba Rugi", type: "Keuangan", desc: "Ringkasan laba kotor, biaya operasional, dan laba bersih bulanan." },
    { title: "Laporan Stok Hampir Habis", type: "Inventory", desc: "Daftar katalog barang yang mendekati batas minimum stok." },
    { title: "Laporan Pelanggan Teraktif", type: "CRM", desc: "Daftar membership dengan total pembelanjaan tertinggi." },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Laporan Bisnis & Analytics</h1>
            <p className="text-zinc-400 text-sm mt-1">Pantau dan download laporan berkala penjualan, keuangan, stok, serta performa CRM.</p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/dashboard"
              className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-2 text-sm font-semibold text-zinc-300 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
          </div>
        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reports.map((r) => (
            <div
              key={r.title}
              className="rounded-xl border border-zinc-800 bg-zinc-900/20 p-6 flex flex-col justify-between hover:border-zinc-700/80 hover:bg-zinc-900/40 transition-all space-y-4"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-teal-400 bg-teal-500/10 rounded-full px-2.5 py-0.5 w-max">
                  {r.type}
                </span>
                <h3 className="text-lg font-bold text-white mt-3">{r.title}</h3>
                <p className="text-sm text-zinc-400 mt-2">{r.desc}</p>
              </div>
              <div className="flex gap-3 mt-4">
                <button 
                  onClick={() => setSelectedReport(r.title)}
                  className="flex-1 rounded-lg bg-zinc-850 hover:bg-zinc-800 text-xs font-bold text-white py-2.5 transition-colors cursor-pointer"
                >
                  Lihat Detail 📊
                </button>
                <button 
                  onClick={() => alert(`Mempersiapkan unduhan excel untuk: ${r.title}...`)}
                  className="flex-1 rounded-lg bg-teal-500 hover:bg-teal-400 text-xs font-bold text-black py-2.5 transition-colors cursor-pointer"
                >
                  Download Excel 📥
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Detail Laporan */}
        {selectedReport && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl animate-in zoom-in-95 duration-200">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-4 mb-4">
                <h3 className="text-xl font-bold text-white">{selectedReport}</h3>
                <button onClick={() => setSelectedReport(null)} className="text-zinc-500 hover:text-white font-bold text-lg cursor-pointer">&times;</button>
              </div>
              
              <div className="space-y-6">
                {selectedReport === "Laporan Laba Rugi" ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800/80">
                        <p className="text-xs text-zinc-400 uppercase font-bold">Total Pendapatan</p>
                        <p className="text-xl font-bold text-teal-400 font-mono mt-1">Rp 25.000.000</p>
                      </div>
                      <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800/80">
                        <p className="text-xs text-zinc-400 uppercase font-bold">Total Pengeluaran</p>
                        <p className="text-xl font-bold text-red-400 font-mono mt-1">Rp 15.000.000</p>
                      </div>
                      <div className="bg-emerald-500/10 rounded-xl p-4 border border-emerald-500/20">
                        <p className="text-xs text-emerald-500 uppercase font-bold">Laba Bersih</p>
                        <p className="text-xl font-bold text-emerald-400 font-mono mt-1">Rp 10.000.000</p>
                      </div>
                    </div>
                    <div className="space-y-3 mt-6">
                      <h4 className="text-sm font-bold text-white">Rincian Keuangan (Bulan Ini)</h4>
                      <div className="bg-zinc-900/50 rounded-lg p-4 text-sm font-mono text-zinc-300 space-y-2 border border-zinc-800">
                        <div className="flex justify-between"><span>Penjualan Kotor</span><span className="text-white">Rp 25.000.000</span></div>
                        <div className="flex justify-between text-red-400 border-b border-zinc-800 pb-2"><span>Harga Pokok Penjualan (HPP)</span><span>- Rp 10.000.000</span></div>
                        <div className="flex justify-between font-bold text-teal-400 pt-1"><span>Laba Kotor</span><span>Rp 15.000.000</span></div>
                        
                        <div className="flex justify-between mt-2 pt-2"><span>Biaya Operasional (Gaji, Sewa)</span><span className="text-red-400">- Rp 4.500.000</span></div>
                        <div className="flex justify-between border-b border-zinc-800 pb-2"><span>Biaya Lain-lain (Pajak, Marketing)</span><span className="text-red-400">- Rp 500.000</span></div>
                        <div className="flex justify-between font-bold text-emerald-400 pt-1 text-base"><span>LABA BERSIH</span><span>Rp 10.000.000</span></div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <div className="text-4xl mb-4">🚧</div>
                    <h4 className="text-lg font-bold text-zinc-300">Data Sedang Disiapkan</h4>
                    <p className="text-sm text-zinc-500 mt-2">Detail untuk laporan <b>{selectedReport}</b> masih dalam tahap pengembangan data dummy.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
