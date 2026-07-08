import Link from "next/link";

export default function KategoriPage() {
  const categories = [
    { id: 1, name: "Minuman", icon: "🥤", color: "text-blue-400 bg-blue-500/10" },
    { id: 2, name: "Makanan", icon: "🍔", color: "text-amber-400 bg-amber-500/10" },
    { id: 3, name: "Camilan", icon: "🍿", color: "text-purple-400 bg-purple-500/10" },
    { id: 4, name: "Bahan Baku", icon: "🌾", color: "text-emerald-400 bg-emerald-500/10" },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Kategori Produk</h1>
            <p className="text-zinc-400 text-sm mt-1">Kelola pengelompokan kategori produk penjualan Anda.</p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/dashboard"
              className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-2 text-sm font-semibold text-zinc-300 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <button className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-semibold text-black hover:bg-teal-400 transition-all">
              + Tambah Kategori
            </button>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {categories.map((c) => (
            <div
              key={c.id}
              className="rounded-xl border border-zinc-800 bg-zinc-900/20 p-6 flex items-center justify-between hover:border-zinc-700/80 hover:bg-zinc-900/40 transition-all"
            >
              <div>
                <span className="text-xs text-zinc-500 font-mono">ID: {c.id}</span>
                <h3 className="text-lg font-bold text-white mt-1">{c.name}</h3>
              </div>
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center text-2xl ${c.color}`}>
                {c.icon}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
