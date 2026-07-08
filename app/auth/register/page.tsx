"use client";

import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 font-sans text-zinc-100 px-6">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-500/5 blur-[120px]" />

      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 shadow-2xl backdrop-blur-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 font-bold text-black text-xl shadow-md">
            S
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Mulai Akun Gratis Anda</h2>
          <p className="text-zinc-400 text-sm">Daftarkan bisnis Anda ke SmartPOS CRM sekarang.</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1">
            <label className="text-xs text-zinc-400 font-semibold uppercase">Nama Lengkap</label>
            <input
              type="text"
              placeholder="Masukkan nama lengkap Anda"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-zinc-400 font-semibold uppercase">Nama Bisnis / Toko</label>
            <input
              type="text"
              placeholder="Masukkan nama bisnis Anda"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-zinc-400 font-semibold uppercase">Alamat Email</label>
            <input
              type="email"
              placeholder="nama@email.com"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-zinc-400 font-semibold uppercase">Kata Sandi</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm focus:border-teal-500 focus:outline-none"
            />
          </div>

          <Link
            href="/dashboard"
            className="block w-full rounded-xl bg-teal-500 py-3 text-center text-sm font-bold text-black hover:bg-teal-400 transition-all shadow-lg shadow-teal-500/10 mt-6"
          >
            Daftar Sekarang
          </Link>
        </form>

        <div className="text-center text-xs text-zinc-500">
          Sudah punya akun?{" "}
          <Link href="/auth/login" className="text-teal-400 hover:underline font-semibold">
            Masuk Disini
          </Link>
        </div>
      </div>
    </div>
  );
}
