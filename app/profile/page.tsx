import Link from "next/link";

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 p-8">
      <div className="max-w-xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Profil Pengguna</h1>
            <p className="text-zinc-400 text-sm mt-1">Kelola detail informasi akun personal login Anda.</p>
          </div>
          <Link
            href="/dashboard"
            className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-2 text-sm font-semibold text-zinc-300 hover:text-white transition-colors"
          >
            Dashboard
          </Link>
        </div>

        {/* Profile Card Mockup */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/20 p-6 space-y-6">
          <div className="flex items-center gap-6">
            <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center text-4xl text-black font-bold shadow-lg shadow-teal-500/10">
              R
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Rian Wijaya</h2>
              <span className="text-xs font-semibold text-teal-400 uppercase tracking-wider bg-teal-500/10 rounded-full px-2.5 py-0.5 border border-teal-500/20 inline-block mt-1">
                Owner Toko
              </span>
            </div>
          </div>

          <div className="space-y-4 border-t border-zinc-850 pt-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Username</p>
                <p className="mt-1 font-semibold text-white">owner_pos</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Email Utama</p>
                <p className="mt-1 font-semibold text-white">rian.wijaya@example.com</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">No. HP (WhatsApp)</p>
                <p className="mt-1 font-semibold text-white">0812-9999-8888</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Terdaftar Sejak</p>
                <p className="mt-1 font-semibold text-white">1 Juli 2026</p>
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-850 pt-6 flex justify-end">
            <button className="rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-semibold text-black hover:bg-teal-400 transition-all">
              Ubah Sandi Akun
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
