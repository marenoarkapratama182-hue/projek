import Link from "next/link";

export default function KaryawanPage() {
  const employees = [
    { username: "owner_pos", name: "Rian Wijaya", role: "Owner", access: "Semua Akses" },
    { username: "admin_siti", name: "Siti Rahma", role: "Admin", access: "Kasir, Produk, CRM, Laporan" },
    { username: "kasir_budi", name: "Budi Santoso", role: "Kasir", access: "Transaksi, Pelanggan, Invoice" },
    { username: "gudang_agus", name: "Agus Pratama", role: "Gudang", access: "Produk, Supplier, Stock Opname" },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Karyawan & Hak Akses (RBAC)</h1>
            <p className="text-zinc-400 text-sm mt-1">Kelola staf, hak akses login (Role Based Access Control), dan audit log aktivitas.</p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/dashboard"
              className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-2 text-sm font-semibold text-zinc-300 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <button className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-semibold text-black hover:bg-teal-400 transition-all">
              + Tambah Staf Baru
            </button>
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/20 backdrop-blur-sm">
          <table className="w-full border-collapse text-left text-sm text-zinc-300">
            <thead className="bg-zinc-900/50 text-xs font-semibold uppercase tracking-wider text-zinc-400 border-b border-zinc-800">
              <tr>
                <th className="px-6 py-4">Username</th>
                <th className="px-6 py-4">Nama Lengkap</th>
                <th className="px-6 py-4">Jabatan (Role)</th>
                <th className="px-6 py-4">Hak Akses Modul</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/65">
              {employees.map((e) => (
                <tr key={e.username} className="hover:bg-zinc-900/40 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-teal-400">@{e.username}</td>
                  <td className="px-6 py-4 font-semibold text-white">{e.name}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block rounded-full px-3 py-0.5 text-xs font-bold ${
                        e.role === "Owner"
                          ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                          : e.role === "Admin"
                          ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          : e.role === "Kasir"
                          ? "bg-teal-500/10 text-teal-400 border border-teal-500/20"
                          : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      }`}
                    >
                      {e.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-400 text-xs font-medium">{e.access}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
