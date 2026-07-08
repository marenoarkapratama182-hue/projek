"use client";

import Link from "next/link";
import { useState } from "react";

export default function InvoicePage() {
  const [invoices, setInvoices] = useState([
    { id: "INV-2026-0001", customer: "Budi Santoso", due: "2026-07-06", amount: 154000, status: "Lunas" },
    { id: "INV-2026-0002", customer: "Siti Rahma", due: "2026-07-06", amount: 45000, status: "Lunas" },
    { id: "INV-2026-0003", customer: "Andi Wijaya", due: "2026-07-13", amount: 230000, status: "Belum Lunas" },
    { id: "INV-2026-0004", customer: "Toko Kelontong Berkah", due: "2026-06-30", amount: 1250000, status: "Jatuh Tempo" },
  ]);

  const [showModal, setShowModal] = useState(false);

  const handleAddInvoice = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newInvoice = {
      id: `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      customer: formData.get("customer") as string,
      due: formData.get("due") as string,
      amount: parseInt(formData.get("amount") as string, 10),
      status: "Belum Lunas"
    };
    setInvoices([newInvoice, ...invoices]);
    setShowModal(false);
  };

  const toggleStatus = (id: string) => {
    setInvoices(prev => prev.map(inv => {
      if (inv.id === id) {
        let newStatus = inv.status;
        if (inv.status === "Lunas") newStatus = "Belum Lunas";
        else if (inv.status === "Belum Lunas") newStatus = "Jatuh Tempo";
        else if (inv.status === "Jatuh Tempo") newStatus = "Lunas";
        return { ...inv, status: newStatus };
      }
      return inv;
    }));
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Tagihan & Invoice</h1>
            <p className="text-zinc-400 text-sm mt-1">Kelola dan pantau status tagihan piutang customer serta cetak invoice PDF/thermal.</p>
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
              + Buat Tagihan Baru
            </button>
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/20 backdrop-blur-sm">
          <table className="w-full border-collapse text-left text-sm text-zinc-300">
            <thead className="bg-zinc-900/50 text-xs font-semibold uppercase tracking-wider text-zinc-400 border-b border-zinc-800">
              <tr>
                <th className="px-6 py-4">Nomor Invoice</th>
                <th className="px-6 py-4">Nama Pelanggan</th>
                <th className="px-6 py-4">Jatuh Tempo</th>
                <th className="px-6 py-4 text-right">Jumlah Tagihan</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/65">
              {invoices.map((i) => (
                <tr key={i.id} className="hover:bg-zinc-900/40 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-teal-400">{i.id}</td>
                  <td className="px-6 py-4 font-semibold text-white">{i.customer}</td>
                  <td className="px-6 py-4 text-zinc-400">{i.due}</td>
                  <td className="px-6 py-4 text-right text-white font-bold font-mono">Rp {i.amount.toLocaleString("id-ID")}</td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => toggleStatus(i.id)}
                      title="Klik untuk ubah status"
                      className={`inline-block rounded-full px-3 py-0.5 text-xs font-bold hover:scale-105 transition-transform cursor-pointer ${
                        i.status === "Lunas"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : i.status === "Belum Lunas"
                          ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          : "bg-red-500/10 text-red-400 border border-red-500/20"
                      }`}
                    >
                      {i.status}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="rounded bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white px-3 py-1 mr-2">
                      Cetak PDF
                    </button>
                    <button className="rounded bg-teal-500/10 hover:bg-teal-500/20 text-xs font-semibold text-teal-400 px-3 py-1">
                      Kirim WA 📱
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal Buat Tagihan/Hutang Customer */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl animate-in zoom-in-95 duration-200">
              <h3 className="text-xl font-bold text-white mb-4">Buat Tagihan / Catat Hutang</h3>
              <form onSubmit={handleAddInvoice} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold uppercase">Nama Pelanggan</label>
                  <input required name="customer" type="text" placeholder="Misal: Andi Wijaya" className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white focus:border-teal-500 focus:outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold uppercase">Jumlah Hutang / Tagihan (Rp)</label>
                  <input required name="amount" type="number" placeholder="Misal: 150000" className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white focus:border-teal-500 focus:outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold uppercase">Tanggal Jatuh Tempo</label>
                  <input required name="due" type="date" className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white focus:border-teal-500 focus:outline-none" />
                </div>
                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 rounded-xl border border-zinc-800 bg-zinc-900/50 py-3 text-sm font-bold text-white hover:bg-zinc-800 transition-all cursor-pointer">Batal</button>
                  <button type="submit" className="flex-1 rounded-xl bg-teal-500 py-3 text-sm font-bold text-black hover:bg-teal-400 transition-all shadow-lg shadow-teal-500/10 cursor-pointer">Simpan Tagihan</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
