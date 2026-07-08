import sql from "@/lib/db";
import KasirClient from "./KasirClient";

export const dynamic = 'force-dynamic';

export default async function KasirPage() {
  // Ambil data produk dari database Supabase
  const products = await sql`SELECT * FROM products ORDER BY category ASC, name ASC`;

  // Filter produk yang ada stoknya, atau kirim semua agar kasir bisa lihat barang kosong
  // Disini kita kirim semua, tombol akan dinonaktifkan di client jika stok <= 0
  return <KasirClient products={products as any} />;
}
