import Link from "next/link";

export default function SupplierPage() {
  const suppliers = [
    { id: 1, name: "PT Sumber Makmur Food", phone: "021-5551234", address: "Kawasan Industri Jatake, Tangerang" },
    { id: 2, name: "CV Agrobisnis Sejahtera", phone: "0812-9999-8888", address: "Lembang, Bandung Barat" },
    { id: 3, name: "Distributor Sembako Nusantara", phone: "022-7776655", address: "Cibadak, Bandung" },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Supplier (Pemasok)</h1>
            <p className="text-zinc-400 text-sm mt-1">Kelola data mitra pemasok bahan baku dan produk siap jual.</p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/dashboard"
              className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-2 text-sm font-semibold text-zinc-300 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <button className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-semibold text-black hover:bg-teal-400 transition-all">
              + Tambah Supplier
            </button>
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/20 backdrop-blur-sm">
          <table className="w-full border-collapse text-left text-sm text-zinc-300">
            <thead className="bg-zinc-900/50 text-xs font-semibold uppercase tracking-wider text-zinc-400 border-b border-zinc-800">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Nama Supplier</th>
                <th className="px-6 py-4">No. Telpon / WhatsApp</th>
                <th className="px-6 py-4">Alamat Kantor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/65">
              {suppliers.map((s) => (
                <tr key={s.id} className="hover:bg-zinc-900/40 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-teal-400">SUPP-{s.id.toString().padStart(3, "0")}</td>
                  <td className="px-6 py-4 font-semibold text-white">{s.name}</td>
                  <td className="px-6 py-4 font-mono text-zinc-400">{s.phone}</td>
                  <td className="px-6 py-4 text-zinc-400">{s.address}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
