"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("kasir");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-teal-500/30 selection:text-teal-200 overflow-x-hidden">
      
      {/* Dynamic Background Glowing Orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-teal-900/20 blur-[120px] mix-blend-screen animate-pulse duration-[10000ms]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-900/20 blur-[150px] mix-blend-screen animate-pulse duration-[12000ms]"></div>
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-blue-900/10 blur-[100px] mix-blend-screen animate-pulse duration-[8000ms]"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay"></div>
      </div>

      {/* Navbar */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/70 backdrop-blur-2xl border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 font-black text-black shadow-[0_0_20px_rgba(45,212,191,0.4)] group-hover:shadow-[0_0_40px_rgba(45,212,191,0.6)] transition-all duration-500 transform group-hover:scale-105">
              <span className="relative z-10">S</span>
              <div className="absolute inset-0 rounded-xl border border-white/20"></div>
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-white group-hover:text-teal-400 transition-colors">SmartPOS</span>
              <span className="text-xs ml-1 font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">PRO</span>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#features" className="text-zinc-400 hover:text-white transition-colors">Fitur</a>
            <a href="#demo" className="text-zinc-400 hover:text-white transition-colors">Demo</a>
            <a href="#pricing" className="text-zinc-400 hover:text-white transition-colors">Harga</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/auth/login" className="hidden sm:block text-sm font-semibold text-zinc-300 hover:text-white transition-colors">Log in</Link>
            <Link href="/auth/register" className="relative inline-flex items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-black hover:scale-105 transition-all duration-300 overflow-hidden group">
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-teal-400 to-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative group-hover:text-white transition-colors">Mulai Gratis</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-32 px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2 text-xs font-semibold text-teal-300 mb-8 backdrop-blur-md shadow-[0_0_20px_rgba(45,212,191,0.15)] animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
            </span>
            Sistem Kasir Masa Depan Telah Hadir v2.0
          </div>
          
          <h1 className="mx-auto max-w-5xl text-5xl sm:text-7xl lg:text-[5.5rem] font-extrabold tracking-tighter leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            <span className="block text-white mb-2">Revolusi Operasional</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-emerald-400 to-cyan-300 pb-2">
              Bisnis UMKM Anda
            </span>
          </h1>
          
          <p className="mx-auto mt-8 max-w-2xl text-lg sm:text-xl text-zinc-400 leading-relaxed font-light animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Tinggalkan cara manual. Kelola kasir, inventaris, piutang, hingga laporan laba-rugi secara otomatis dalam satu antarmuka yang sangat elegan dan responsif.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
            <Link
              href="/kasir"
              className="w-full sm:w-auto rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-500 px-8 py-4 text-base font-bold text-black hover:scale-105 transition-all shadow-[0_0_40px_rgba(45,212,191,0.4)] hover:shadow-[0_0_80px_rgba(45,212,191,0.6)] flex items-center justify-center gap-2 group"
            >
              Coba Kasir Langsung
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <Link
              href="/dashboard"
              className="w-full sm:w-auto rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 px-8 py-4 text-base font-bold text-white backdrop-blur-md transition-all flex items-center justify-center gap-2"
            >
              Lihat Dashboard Admin
            </Link>
          </div>
        </section>

        {/* Interactive Interactive Preview Section */}
        <section id="demo" className="relative px-6 lg:px-8 max-w-6xl mx-auto pb-32">
          <div className="absolute inset-0 bg-gradient-to-b from-teal-500/10 to-transparent rounded-[3rem] blur-3xl opacity-50 -z-10"></div>
          <div className="rounded-[2.5rem] border border-white/10 bg-zinc-950/50 backdrop-blur-2xl shadow-2xl overflow-hidden p-3 md:p-6 animate-in fade-in zoom-in-95 duration-1000 delay-500">
            
            {/* Window Header */}
            <div className="flex items-center justify-between mb-6 px-4 pt-2">
              <div className="flex gap-2">
                <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
                <div className="h-3 w-3 rounded-full bg-yellow-500/80"></div>
                <div className="h-3 w-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="flex gap-4 border border-white/10 rounded-full p-1 bg-black/40">
                <button onClick={() => setActiveTab("kasir")} className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${activeTab === 'kasir' ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-white'}`}>POS Kasir</button>
                <button onClick={() => setActiveTab("dashboard")} className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${activeTab === 'dashboard' ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-white'}`}>Analytics</button>
              </div>
              <div className="w-12"></div> {/* spacer */}
            </div>

            {/* Dynamic Content based on Tab */}
            <div className="bg-black/40 rounded-2xl border border-white/5 p-6 h-[400px] flex overflow-hidden">
              {activeTab === "kasir" ? (
                <div className="flex w-full gap-6 animate-in slide-in-from-right-4 duration-300">
                  {/* Kasir Products Grid */}
                  <div className="flex-[2] grid grid-cols-3 gap-4 overflow-y-auto pr-2 custom-scrollbar">
                    {[
                      { icon: "☕", name: "Kopi Gula Aren", price: "25.000" },
                      { icon: "🍵", name: "Matcha Latte", price: "28.000" },
                      { icon: "🥐", name: "Croissant Butter", price: "22.000" },
                      { icon: "🥪", name: "Club Sandwich", price: "35.000" },
                      { icon: "🍝", name: "Spaghetti Aglio", price: "45.000" },
                      { icon: "🍰", name: "Cheesecake", price: "32.000" }
                    ].map((item, i) => (
                      <div key={i} className="bg-zinc-900/50 rounded-xl border border-white/5 p-4 flex flex-col justify-between hover:bg-zinc-800/80 hover:border-teal-500/50 transition-colors cursor-pointer group shadow-sm">
                        <div className="h-12 w-12 rounded-lg bg-teal-500/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform text-2xl">{item.icon}</div>
                        <div>
                          <div className="text-xs font-bold text-white mb-1 truncate">{item.name}</div>
                          <div className="text-[10px] font-mono text-teal-400">Rp {item.price}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Kasir Cart Sidebar */}
                  <div className="flex-1 bg-zinc-900/80 border border-white/5 rounded-xl p-4 flex flex-col shadow-inner">
                    <div className="text-sm font-bold text-white mb-4 border-b border-white/10 pb-2">Keranjang Belanja</div>
                    <div className="flex-1 space-y-3 overflow-y-auto">
                      <div className="flex justify-between items-center bg-black/30 p-2 rounded-lg border border-white/5">
                        <div className="flex items-center gap-2">
                          <div className="h-6 w-6 bg-teal-500/20 text-teal-400 rounded flex items-center justify-center text-[10px] font-bold">2x</div>
                          <div className="text-xs text-zinc-300">Kopi Gula Aren</div>
                        </div>
                        <div className="text-[10px] font-mono text-white">50.000</div>
                      </div>
                      <div className="flex justify-between items-center bg-black/30 p-2 rounded-lg border border-white/5">
                        <div className="flex items-center gap-2">
                          <div className="h-6 w-6 bg-teal-500/20 text-teal-400 rounded flex items-center justify-center text-[10px] font-bold">1x</div>
                          <div className="text-xs text-zinc-300">Cheesecake</div>
                        </div>
                        <div className="text-[10px] font-mono text-white">32.000</div>
                      </div>
                    </div>
                    <div className="mt-auto border-t border-white/10 pt-3 space-y-2">
                       <div className="flex justify-between text-xs text-zinc-400"><span>Subtotal</span><span className="font-mono">82.000</span></div>
                       <div className="flex justify-between text-xs text-zinc-400"><span>Pajak (10%)</span><span className="font-mono">8.200</span></div>
                       <div className="flex justify-between text-sm font-bold text-white pt-1"><span>Total Bayar</span><span className="text-teal-400 font-mono">Rp 90.200</span></div>
                       <button className="w-full bg-teal-500 hover:bg-teal-400 text-black text-xs font-bold py-3 rounded-lg mt-3 shadow-lg shadow-teal-500/20 transition-all cursor-pointer">Bayar Sekarang</button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-full flex flex-col gap-6 animate-in slide-in-from-left-4 duration-300">
                   {/* Analytics Top Cards */}
                   <div className="grid grid-cols-3 gap-6">
                      <div className="bg-zinc-900/80 rounded-xl border border-white/5 p-5 shadow-sm hover:-translate-y-1 transition-transform">
                         <div className="flex items-center gap-2 mb-3 text-emerald-400">
                            <span className="text-lg">💰</span>
                            <span className="text-[10px] font-bold bg-emerald-400/10 px-2 py-0.5 rounded-full">+15.2%</span>
                         </div>
                         <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">Pendapatan Hari Ini</div>
                         <div className="text-2xl font-bold text-white font-mono">Rp 4.250k</div>
                      </div>
                      <div className="bg-zinc-900/80 rounded-xl border border-white/5 p-5 shadow-sm hover:-translate-y-1 transition-transform">
                         <div className="flex items-center gap-2 mb-3 text-blue-400">
                            <span className="text-lg">🧾</span>
                            <span className="text-[10px] font-bold bg-blue-400/10 px-2 py-0.5 rounded-full">+8.4%</span>
                         </div>
                         <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">Total Transaksi</div>
                         <div className="text-2xl font-bold text-white font-mono">142 <span className="text-sm text-zinc-500 font-sans">struk</span></div>
                      </div>
                      <div className="bg-zinc-900/80 rounded-xl border border-white/5 p-5 shadow-sm hover:-translate-y-1 transition-transform">
                         <div className="flex items-center gap-2 mb-3 text-purple-400">
                            <span className="text-lg">⭐</span>
                            <span className="text-[10px] font-bold bg-purple-400/10 px-2 py-0.5 rounded-full">Top 1</span>
                         </div>
                         <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">Produk Terlaris</div>
                         <div className="text-xl font-bold text-white">Kopi Gula Aren</div>
                      </div>
                   </div>
                   {/* Analytics Chart */}
                   <div className="flex-1 bg-zinc-900/50 rounded-xl border border-white/5 p-6 flex flex-col">
                      <div className="text-xs font-bold text-zinc-400 mb-4 uppercase tracking-widest">Grafik Penjualan 7 Hari Terakhir</div>
                      <div className="flex-1 flex items-end justify-between gap-3">
                        {[40, 60, 30, 80, 50, 90, 70].map((h, i) => (
                          <div key={i} className="group w-full relative flex items-end justify-center h-full">
                             <div className="absolute bottom-[110%] opacity-0 group-hover:opacity-100 transition-opacity bg-black border border-white/10 text-[10px] text-white px-2 py-1 rounded shadow-lg whitespace-nowrap">
                               Rp {(h * 50).toLocaleString('id-ID')}k
                             </div>
                             <div className="w-full bg-gradient-to-t from-teal-500/20 to-teal-400/50 rounded-t-md hover:from-teal-400 hover:to-emerald-400 transition-colors cursor-pointer" style={{ height: `${h}%` }}></div>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between mt-3 border-t border-white/5 pt-2 text-[10px] text-zinc-500 font-mono">
                         <span>Sen</span><span>Sel</span><span>Rab</span><span>Kam</span><span>Jum</span><span>Sab</span><span>Min</span>
                      </div>
                   </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Feature Bento Grid */}
        <section id="features" className="py-24 relative">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-teal-400 font-bold tracking-widest uppercase text-xs mb-3">Ekosistem Super</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-white">Dirancang untuk<br/>Skala Bisnis Anda</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Feature 1 - Large */}
              <div className="md:col-span-2 group rounded-3xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-transparent p-8 hover:bg-white/[0.06] transition-all overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-opacity">
                  <div className="text-8xl">💳</div>
                </div>
                <div className="relative z-10 w-2/3">
                  <div className="h-12 w-12 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400 mb-6 font-bold">01</div>
                  <h4 className="text-2xl font-bold text-white mb-3">Transaksi Secepat Kilat</h4>
                  <p className="text-zinc-400 leading-relaxed">Selesaikan pembayaran dalam hitungan detik. Dukungan penuh untuk tunai, QRIS, kartu debit, hingga pencatatan hutang pelanggan secara otomatis.</p>
                </div>
              </div>

              {/* Feature 2 - Small */}
              <div className="group rounded-3xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-transparent p-8 hover:bg-white/[0.06] transition-all">
                <div className="h-12 w-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 font-bold">02</div>
                <h4 className="text-xl font-bold text-white mb-3">Live Analytics</h4>
                <p className="text-zinc-400 leading-relaxed text-sm">Pantau laba rugi dan stok barang secara real-time dari HP Anda di mana pun Anda berada.</p>
              </div>

              {/* Feature 3 - Small */}
              <div className="group rounded-3xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-transparent p-8 hover:bg-white/[0.06] transition-all">
                <div className="h-12 w-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-6 font-bold">03</div>
                <h4 className="text-xl font-bold text-white mb-3">Manajemen Stok Gudang</h4>
                <p className="text-zinc-400 leading-relaxed text-sm">Peringatan stok habis, mutasi barang otomatis, dan dukungan pencatatan stok multi-cabang.</p>
              </div>

              {/* Feature 4 - Large */}
              <div className="md:col-span-2 group rounded-3xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-transparent p-8 hover:bg-white/[0.06] transition-all overflow-hidden relative">
                <div className="absolute bottom-0 right-10 translate-y-1/4 opacity-30 group-hover:opacity-80 transition-opacity duration-500">
                   <div className="w-48 h-32 bg-white/5 border border-white/10 rounded-t-xl p-4 flex flex-col gap-2">
                      <div className="h-4 w-1/2 bg-teal-500/50 rounded"></div>
                      <div className="h-4 w-3/4 bg-white/20 rounded"></div>
                      <div className="h-4 w-1/3 bg-white/20 rounded"></div>
                   </div>
                </div>
                <div className="relative z-10 w-2/3">
                  <div className="h-12 w-12 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-6 font-bold">04</div>
                  <h4 className="text-2xl font-bold text-white mb-3">CRM & Loyalty Program</h4>
                  <p className="text-zinc-400 leading-relaxed">Tingkatkan retensi pelanggan dengan sistem membership bertingkat (Bronze ke Platinum) dan pengumpulan poin otomatis tiap transaksi.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 relative">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-white">Investasi Cerdas untuk Bisnis Anda</h2>
              <p className="text-zinc-400 mt-4">Pilih paket yang paling sesuai dengan skala operasional Anda.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Basic */}
              <div className="rounded-3xl border border-white/5 bg-white/[0.02] p-8">
                <h3 className="text-xl font-bold text-white mb-2">Starter</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-white">Gratis</span>
                </div>
                <ul className="space-y-4 mb-8 text-sm text-zinc-400">
                  <li className="flex items-center gap-3"><span className="text-teal-500">✓</span> 1 Kasir (Device)</li>
                  <li className="flex items-center gap-3"><span className="text-teal-500">✓</span> Maks 100 Transaksi / hari</li>
                  <li className="flex items-center gap-3"><span className="text-teal-500">✓</span> Laporan Harian Dasar</li>
                </ul>
                <button className="w-full rounded-xl border border-white/10 bg-transparent py-3 text-sm font-bold text-white hover:bg-white/5 transition-colors">Daftar Gratis</button>
              </div>

              {/* Pro (Highlighted) */}
              <div className="rounded-3xl border border-teal-500/30 bg-teal-900/10 p-8 relative transform md:-translate-y-4 shadow-[0_0_40px_rgba(45,212,191,0.1)]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-teal-400 to-emerald-400 text-black text-xs font-bold px-3 py-1 rounded-full">PALING POPULER</div>
                <h3 className="text-xl font-bold text-white mb-2">Pro Business</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-teal-400">Rp 149k</span>
                  <span className="text-zinc-500">/bulan</span>
                </div>
                <ul className="space-y-4 mb-8 text-sm text-zinc-300">
                  <li className="flex items-center gap-3"><span className="text-teal-500">✓</span> Unlimited Transaksi</li>
                  <li className="flex items-center gap-3"><span className="text-teal-500">✓</span> Manajemen Stok & Multi-Gudang</li>
                  <li className="flex items-center gap-3"><span className="text-teal-500">✓</span> Laporan Keuangan Lengkap</li>
                  <li className="flex items-center gap-3"><span className="text-teal-500">✓</span> CRM & Membership</li>
                </ul>
                <button className="w-full rounded-xl bg-teal-500 py-3 text-sm font-bold text-black hover:bg-teal-400 transition-colors shadow-lg shadow-teal-500/20">Coba Gratis 14 Hari</button>
              </div>

              {/* Enterprise */}
              <div className="rounded-3xl border border-white/5 bg-white/[0.02] p-8">
                <h3 className="text-xl font-bold text-white mb-2">Enterprise</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-white">Custom</span>
                </div>
                <ul className="space-y-4 mb-8 text-sm text-zinc-400">
                  <li className="flex items-center gap-3"><span className="text-teal-500">✓</span> Unlimited Outlet / Cabang</li>
                  <li className="flex items-center gap-3"><span className="text-teal-500">✓</span> Custom API Integration</li>
                  <li className="flex items-center gap-3"><span className="text-teal-500">✓</span> Dedicated Account Manager</li>
                </ul>
                <button className="w-full rounded-xl border border-white/10 bg-transparent py-3 text-sm font-bold text-white hover:bg-white/5 transition-colors">Hubungi Sales</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-black/80 pt-16 pb-8 backdrop-blur-xl relative z-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between gap-10 mb-16">
            <div className="max-w-xs">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-teal-500 flex items-center justify-center text-xs font-bold text-black">S</div>
                <span className="font-bold text-white text-lg">SmartPOS PRO</span>
              </div>
              <p className="text-zinc-500 text-sm">Memberdayakan jutaan UMKM Indonesia dengan teknologi manajemen bisnis kelas dunia.</p>
            </div>
            <div className="flex gap-16">
              <div>
                <h4 className="text-white font-bold mb-4">Produk</h4>
                <ul className="space-y-2 text-sm text-zinc-500">
                  <li><a href="#" className="hover:text-teal-400 transition-colors">POS Kasir</a></li>
                  <li><a href="#" className="hover:text-teal-400 transition-colors">Inventory</a></li>
                  <li><a href="#" className="hover:text-teal-400 transition-colors">CRM Pelanggan</a></li>
                  <li><a href="#" className="hover:text-teal-400 transition-colors">Laporan Keuangan</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4">Perusahaan</h4>
                <ul className="space-y-2 text-sm text-zinc-500">
                  <li><a href="#" className="hover:text-teal-400 transition-colors">Tentang Kami</a></li>
                  <li><a href="#" className="hover:text-teal-400 transition-colors">Karir</a></li>
                  <li><a href="#" className="hover:text-teal-400 transition-colors">Hubungi Kami</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
            <p>&copy; {new Date().getFullYear()} SmartPOS Technologies Inc. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-zinc-300 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-zinc-300 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
