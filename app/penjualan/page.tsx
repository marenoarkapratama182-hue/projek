"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
}

interface Sale {
  invoice: string;
  customer: string;
  date: string;
  total: number;
  method: string;
  status: string;
  items?: CartItem[];
}

export default function PenjualanPage() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [expandedInvoice, setExpandedInvoice] = useState<string | null>(null);

  useEffect(() => {
    // Default demo data
    const defaultSales: Sale[] = [
      { invoice: "INV-2026-0001", customer: "Budi Santoso", date: "2026-07-06", total: 154000, method: "QRIS", status: "Lunas", items: [{ id: 1, name: "Paket Nasi Spesial", price: 77000, qty: 2 }] },
      { invoice: "INV-2026-0002", customer: "Siti Rahma", date: "2026-07-06", total: 45000, method: "Tunai", status: "Lunas", items: [{ id: 2, name: "Mie Goreng", price: 22500, qty: 2 }] },
      { invoice: "INV-2026-0003", customer: "Umum (Walk-in)", date: "2026-07-06", total: 67000, method: "Debit", status: "Lunas", items: [{ id: 3, name: "Kopi Susu Gula Aren", price: 20000, qty: 2 }, { id: 4, name: "Roti Bakar", price: 27000, qty: 1 }] },
      { invoice: "INV-2026-0004", customer: "Andi Wijaya", date: "2026-07-06", total: 230000, method: "Transfer", status: "Belum Lunas", items: [{ id: 5, name: "Catering Harian", price: 230000, qty: 1 }] },
    ];

    try {
      // Try to load dynamic sales from localStorage
      const localSales = localStorage.getItem('smartpos_sales');
      if (localSales) {
        const parsed = JSON.parse(localSales);
        // Combine dynamic sales with default sales
        setSales([...parsed, ...defaultSales]);
      } else {
        setSales(defaultSales);
      }
    } catch (e) {
      console.error("Failed to load sales from localStorage", e);
      setSales(defaultSales);
    }
  }, []);

  const toggleExpand = (invoice: string) => {
    setExpandedInvoice(expandedInvoice === invoice ? null : invoice);
  };

  const toggleStatus = (e: React.MouseEvent, invoice: string) => {
    e.stopPropagation(); // Mencegah baris terbuka saat tombol status diklik
    setSales(prev => {
      const newSales = prev.map(s => {
        if (s.invoice === invoice) {
          return { ...s, status: s.status === "Lunas" ? "Belum Lunas" : "Lunas" };
        }
        return s;
      });
      
      // Simpan ke localStorage
      try {
        localStorage.setItem('smartpos_sales', JSON.stringify(newSales));
      } catch (err) {
        console.error("Failed to update status in localStorage", err);
      }
      
      return newSales;
    });
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Riwayat Penjualan</h1>
            <p className="text-zinc-400 text-sm mt-1">Lacak seluruh riwayat invoice transaksi kasir dan status pembayaran pelanggan.</p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/dashboard"
              className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-2 text-sm font-semibold text-zinc-300 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/kasir"
              className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-semibold text-black hover:bg-teal-400 transition-all shadow-lg shadow-teal-500/20 hover:shadow-teal-500/40"
            >
              + Transaksi Baru
            </Link>
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/20 backdrop-blur-sm shadow-2xl">
          <table className="w-full border-collapse text-left text-sm text-zinc-300">
            <thead className="bg-zinc-900/50 text-xs font-semibold uppercase tracking-wider text-zinc-400 border-b border-zinc-800">
              <tr>
                <th className="px-6 py-4">No. Invoice</th>
                <th className="px-6 py-4">Pelanggan</th>
                <th className="px-6 py-4">Tanggal</th>
                <th className="px-6 py-4">Metode Bayar</th>
                <th className="px-6 py-4 text-right">Total Transaksi</th>
                <th className="px-6 py-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/65">
              {sales.map((s) => (
                <React.Fragment key={s.invoice}>
                  <tr 
                    onClick={() => toggleExpand(s.invoice)}
                    className="hover:bg-zinc-900/60 transition-colors cursor-pointer group"
                  >
                    <td className="px-6 py-4 font-mono text-xs text-teal-400 flex items-center gap-2">
                      <span className={`transition-transform duration-200 ${expandedInvoice === s.invoice ? 'rotate-90' : ''}`}>▶</span>
                      {s.invoice}
                    </td>
                    <td className="px-6 py-4 font-semibold text-white">{s.customer}</td>
                    <td className="px-6 py-4 text-zinc-400">{s.date}</td>
                    <td className="px-6 py-4 text-zinc-400 font-medium">{s.method}</td>
                    <td className="px-6 py-4 text-right text-white font-bold font-mono">Rp {s.total.toLocaleString("id-ID")}</td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={(e) => toggleStatus(e, s.invoice)}
                        title="Klik untuk ubah status"
                        className={`inline-block rounded-full px-3 py-0.5 text-xs font-bold hover:scale-105 transition-transform cursor-pointer ${
                          s.status === "Lunas"
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                            : "bg-red-500/10 text-red-400 border border-red-500/20"
                        }`}
                      >
                        {s.status}
                      </button>
                    </td>
                  </tr>
                  
                  {/* Expanded Detail Row */}
                  {expandedInvoice === s.invoice && (
                    <tr className="bg-black/40">
                      <td colSpan={6} className="px-8 py-6 border-l-2 border-teal-500">
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500">Detail Produk Dibeli</h4>
                          {s.items && s.items.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                              {s.items.map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between rounded-lg bg-zinc-900/50 p-3 border border-zinc-800/80">
                                  <div className="flex items-center gap-3">
                                    <div className="h-8 w-8 rounded bg-zinc-800 flex items-center justify-center font-bold text-xs text-zinc-400">
                                      {item.qty}x
                                    </div>
                                    <div>
                                      <p className="font-semibold text-white text-sm">{item.name}</p>
                                      <p className="text-xs text-zinc-500">Rp {item.price.toLocaleString("id-ID")} / item</p>
                                    </div>
                                  </div>
                                  <div className="font-mono text-sm font-bold text-teal-400">
                                    Rp {(item.price * item.qty).toLocaleString("id-ID")}
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-sm text-zinc-500 italic">Detail produk tidak tersedia untuk invoice ini.</p>
                          )}
                          <div className="flex justify-end mt-4 pt-4 border-t border-zinc-800 border-dashed gap-3">
                             <button className="text-xs font-bold text-zinc-400 hover:text-white transition-colors bg-zinc-900 px-4 py-2 rounded-lg border border-zinc-800">
                               Cetak Ulang Struk
                             </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
              {sales.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-zinc-500">
                    Belum ada riwayat transaksi penjualan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
