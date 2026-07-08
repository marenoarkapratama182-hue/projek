"use client";

import Link from "next/link";
import { useState } from "react";

export default function PelangganPage() {
  const [customers, setCustomers] = useState([
    { name: "Budi Santoso", phone: "081234567890", email: "budi@example.com", address: "Jakarta", level: "Platinum", points: 1520 },
    { name: "Siti Rahma", phone: "082345678901", email: "siti@example.com", address: "Bandung", level: "Gold", points: 840 },
    { name: "Andi Wijaya", phone: "083456789012", email: "andi@example.com", address: "Surabaya", level: "Silver", points: 310 },
    { name: "Dewi Lestari", phone: "084567890123", email: "dewi@example.com", address: "Yogyakarta", level: "Bronze", points: 95 },
  ]);

  const [showModal, setShowModal] = useState(false);

  const handleAddCustomer = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newCustomer = {
      name: formData.get("name") as string,
      phone: formData.get("phone") as string,
      email: formData.get("email") as string,
      address: formData.get("address") as string,
      level: "Bronze",
      points: 0
    };
    setCustomers([newCustomer, ...customers]);
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Pelanggan (CRM)</h1>
            <p className="text-zinc-400 text-sm mt-1">Kelola profil data pelanggan, tingkatan membership, dan loyalty points.</p>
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
              + Tambah Pelanggan
            </button>
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/20 backdrop-blur-sm">
          <table className="w-full border-collapse text-left text-sm text-zinc-300">
            <thead className="bg-zinc-900/50 text-xs font-semibold uppercase tracking-wider text-zinc-400 border-b border-zinc-800">
              <tr>
                <th className="px-6 py-4">Nama Pelanggan</th>
                <th className="px-6 py-4">WhatsApp / Telp</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Alamat</th>
                <th className="px-6 py-4 text-center">Membership</th>
                <th className="px-6 py-4 text-right">Loyalty Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/65">
              {customers.map((c) => (
                <tr key={c.phone} className="hover:bg-zinc-900/40 transition-colors">
                  <td className="px-6 py-4 font-semibold text-white">{c.name}</td>
                  <td className="px-6 py-4 font-mono text-zinc-400">{c.phone}</td>
                  <td className="px-6 py-4 text-zinc-400">{c.email}</td>
                  <td className="px-6 py-4 text-zinc-400">{c.address}</td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`inline-block rounded-full px-3 py-0.5 text-xs font-bold ${
                        c.level === "Platinum"
                          ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                          : c.level === "Gold"
                          ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          : c.level === "Silver"
                          ? "bg-zinc-400/10 text-zinc-300 border border-zinc-400/20"
                          : "bg-orange-800/10 text-orange-400 border border-orange-800/20"
                      }`}
                    >
                      {c.level}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-teal-400 font-bold font-mono">
                    {c.points.toLocaleString("id-ID")} pts
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal Tambah Pelanggan */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl animate-in zoom-in-95 duration-200">
              <h3 className="text-xl font-bold text-white mb-4">Tambah Pelanggan Baru</h3>
              <form onSubmit={handleAddCustomer} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold uppercase">Nama Lengkap</label>
                  <input required name="name" type="text" placeholder="Misal: John Doe" className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white focus:border-teal-500 focus:outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold uppercase">No. WhatsApp</label>
                  <input required name="phone" type="tel" placeholder="Misal: 081234567890" className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white focus:border-teal-500 focus:outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold uppercase">Email (Opsional)</label>
                  <input name="email" type="email" placeholder="Misal: john@example.com" className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white focus:border-teal-500 focus:outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold uppercase">Alamat</label>
                  <textarea name="address" rows={2} placeholder="Misal: Jl. Mawar No. 123" className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white focus:border-teal-500 focus:outline-none"></textarea>
                </div>
                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 rounded-xl border border-zinc-800 bg-zinc-900/50 py-3 text-sm font-bold text-white hover:bg-zinc-800 transition-all cursor-pointer">Batal</button>
                  <button type="submit" className="flex-1 rounded-xl bg-teal-500 py-3 text-sm font-bold text-black hover:bg-teal-400 transition-all shadow-lg shadow-teal-500/10 cursor-pointer">Simpan Pelanggan</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
