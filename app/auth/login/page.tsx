"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { loginAction } from "../actions";

export default function LoginPage() {
  const [error, setError] = useState<string>("");
  const [isPending, startTransition] = useTransition();

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const formData = new FormData(e.currentTarget);
    
    startTransition(async () => {
      const result = await loginAction(formData);
      if (result?.error) {
        setError(result.error);
      }
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 font-sans text-zinc-100 px-6">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-500/5 blur-[120px]" />

      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 shadow-2xl backdrop-blur-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 font-bold text-black text-xl shadow-md">
            S
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Selamat Datang Kembali</h2>
          <p className="text-zinc-400 text-sm">Masuk ke dashboard SmartPOS CRM Anda.</p>
        </div>

        <form className="space-y-4" onSubmit={handleLogin}>
          {error && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-xs text-red-400 font-semibold text-center">
              {error}
            </div>
          )}
          <div className="space-y-1">
            <label className="text-xs text-zinc-400 font-semibold uppercase">Username / Email</label>
            <input
              type="text"
              name="username"
              required
              placeholder="Masukkan username atau email"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm placeholder-zinc-650 focus:border-teal-500 focus:outline-none text-white"
            />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-xs text-zinc-400 font-semibold uppercase">Kata Sandi</label>
              <a href="#" className="text-xs text-teal-400 hover:text-teal-300">Lupa Sandi?</a>
            </div>
            <input
              type="password"
              name="password"
              required
              placeholder="••••••••"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm placeholder-zinc-650 focus:border-teal-500 focus:outline-none text-white"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="block w-full rounded-xl bg-teal-500 py-3 text-center text-sm font-bold text-black hover:bg-teal-400 transition-all shadow-lg shadow-teal-500/10 mt-6 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isPending ? "Memproses..." : "Masuk Sekarang"}
          </button>
        </form>

        <div className="text-center text-xs text-zinc-500">
          Belum punya akun?{" "}
          <Link href="/auth/register" className="text-teal-400 hover:underline font-semibold">
            Daftar Gratis
          </Link>
        </div>
      </div>
    </div>
  );
}
