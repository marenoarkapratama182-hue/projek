"use client";

import Link from "next/link";
import { useState } from "react";

export default function SettingPage() {
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    // Simulasi proses penyimpanan
    setTimeout(() => {
      setIsSaving(false);
      setIsSaved(true);
      // Hilangkan pesan sukses setelah 3 detik
      setTimeout(() => setIsSaved(false), 3000);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Pengaturan Aplikasi</h1>
            <p className="text-zinc-400 text-sm mt-1">Konfigurasi profil toko, tarif pajak, thermal printer, dan integrasi pembayaran.</p>
          </div>
          <Link
            href="/dashboard"
            className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-2 text-sm font-semibold text-zinc-300 hover:text-white transition-colors self-start md:self-auto"
          >
            Dashboard
          </Link>
        </div>

        {/* Setting Card Form Mockup */}
        <form onSubmit={handleSave} className="rounded-xl border border-zinc-800 bg-zinc-900/20 p-6 space-y-6 relative overflow-hidden">
          {/* Success Notification */}
          {isSaved && (
            <div className="absolute top-0 left-0 w-full bg-emerald-500/20 border-b border-emerald-500/30 p-3 text-center text-emerald-400 font-bold text-sm animate-in slide-in-from-top-full duration-300 z-10">
              Pengaturan berhasil disimpan! ✅
            </div>
          )}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white">Profil Toko</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs text-zinc-400 font-semibold uppercase">Nama Toko</label>
                <input
                  type="text"
                  defaultValue="SmartPOS Coffee & Bakery"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-sm focus:border-teal-500 focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-zinc-400 font-semibold uppercase">Nomor Kontak (WhatsApp)</label>
                <input
                  type="text"
                  defaultValue="081234567890"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-sm focus:border-teal-500 focus:outline-none"
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className="text-xs text-zinc-400 font-semibold uppercase">Alamat Toko</label>
                <textarea
                  defaultValue="Jl. Jendral Sudirman No. 45, Kebayoran Baru, Jakarta Selatan"
                  rows={2}
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-sm focus:border-teal-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-850 pt-6 space-y-4">
            <h2 className="text-lg font-bold text-white">Konfigurasi Pembayaran & Pajak</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs text-zinc-400 font-semibold uppercase">Pajak Pertambahan Nilai (PPN)</label>
                <select className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-sm focus:border-teal-500 focus:outline-none">
                  <option>10% (Standar Kuliner)</option>
                  <option>11% (PPN Nasional)</option>
                  <option>0% (Non-Pajak)</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-zinc-400 font-semibold uppercase">Metode Pembayaran Aktif</label>
                <div className="flex flex-wrap gap-2 pt-1.5">
                  {["Tunai", "QRIS", "Debit/Kredit", "Transfer Bank"].map((m) => (
                    <span key={m} className="rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20 text-xs font-semibold px-3 py-1">
                      ✓ {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-850 pt-6 flex justify-end">
            <button 
              type="submit" 
              disabled={isSaving}
              className="rounded-xl bg-teal-500 px-6 py-3 text-sm font-bold text-black hover:bg-teal-400 transition-all shadow-lg shadow-teal-500/10 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSaving ? "Menyimpan..." : "Simpan Pengaturan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
