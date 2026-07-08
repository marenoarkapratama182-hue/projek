"use client";

import Link from "next/link";
import { useState } from "react";

export default function PembelianPage() {
  const [purchases, setPurchases] = useState([
    { id: "PO-2026-001", supplier: "PT Sumber Makmur Food", date: "2026-07-01", total: 4500000, status: "Diterima" },
    { id: "PO-2026-002", supplier: "CV Agrobisnis Sejahtera", date: "2026-07-04", total: 1200000, status: "Diproses" },
    { id: "PO-2026-003", supplier: "Distributor Sembako Nusantara", date: "2026-07-05", total: 850000, status: "Draft" },
  ]);

  const [showModal, setShowModal] = useState(false);

  const handleAddPO = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newPO = {
      id: `PO-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      supplier: formData.get("supplier") as string,
      date: new Date().toISOString().split("T")[0],
      total: parseInt(formData.get("total") as string, 10),
      status: formData.get("status") as string,
    };
    setPurchases([newPO, ...purchases]);
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Pembelian Stok (PO)</h1>
            <p className="text-zinc-400 text-sm mt-1">Kelola pemesanan stok barang (Purchase Order) kepada supplier.</p>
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
              + Buat Purchase Order
            </button>
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/20 backdrop-blur-sm">
          <table className="w-full border-collapse text-left text-sm text-zinc-300">
            <thead className="bg-zinc-900/50 text-xs font-semibold uppercase tracking-wider text-zinc-400 border-b border-zinc-800">
              <tr>
                <th className="px-6 py-4">Nomor PO</th>
                <th className="px-6 py-4">Supplier</th>
                <th className="px-6 py-4">Tanggal Transaksi</th>
                <th className="px-6 py-4 text-right">Total Biaya</th>
                <th className="px-6 py-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/65">
              {purchases.map((p) => (
                <tr key={p.id} className="hover:bg-zinc-900/40 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-teal-400">{p.id}</td>
                  <td className="px-6 py-4 font-semibold text-white">{p.supplier}</td>
                  <td className="px-6 py-4 text-zinc-400">{p.date}</td>
                  <td className="px-6 py-4 text-right text-white font-bold font-mono">Rp {p.total.toLocaleString("id-ID")}</td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`inline-block rounded-full px-3 py-0.5 text-xs font-bold ${
                        p.status === "Diterima"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : p.status === "Diproses"
                          ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          : "bg-zinc-700/10 text-zinc-400 border border-zinc-700/20"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal Buat PO */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl animate-in zoom-in-95 duration-200">
              <h3 className="text-xl font-bold text-white mb-4">Buat Purchase Order Baru</h3>
              <form onSubmit={handleAddPO} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold uppercase">Nama Supplier</label>
                  <input required name="supplier" type="text" placeholder="Misal: PT Sumber Makmur Food" className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white focus:border-teal-500 focus:outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold uppercase">Total Biaya (Rp)</label>
                  <input required name="total" type="number" placeholder="Misal: 4500000" className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white focus:border-teal-500 focus:outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold uppercase">Status Pembelian</label>
                  <select name="status" className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white focus:border-teal-500 focus:outline-none">
                    <option value="Draft">Draft</option>
                    <option value="Diproses">Diproses</option>
                    <option value="Diterima">Diterima</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 rounded-xl border border-zinc-800 bg-zinc-900/50 py-3 text-sm font-bold text-white hover:bg-zinc-800 transition-all cursor-pointer">Batal</button>
                  <button type="submit" className="flex-1 rounded-xl bg-teal-500 py-3 text-sm font-bold text-black hover:bg-teal-400 transition-all shadow-lg shadow-teal-500/10 cursor-pointer">Buat PO</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
