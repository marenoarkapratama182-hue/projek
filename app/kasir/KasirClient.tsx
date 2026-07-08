"use client";

import { useState } from "react";
import Link from "next/link";

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
}

interface CartItem extends Product {
  qty: number;
}

export default function KasirClient({ products }: { products: Product[] }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState("");
  const [showReceipt, setShowReceipt] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState("Tunai");
  const [isProcessing, setIsProcessing] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [receiptData, setReceiptData] = useState<{
    items: CartItem[];
    subtotal: number;
    tax: number;
    total: number;
    invoiceNo: string;
    paymentMethod: string;
    date: string;
    customerName?: string;
  } | null>(null);

  // Helper function to get icon based on category
  const getIcon = (category: string) => {
    const lower = category.toLowerCase();
    if (lower.includes('kopi') || lower.includes('minuman')) return "☕";
    if (lower.includes('makanan')) return "🍛";
    if (lower.includes('camilan') || lower.includes('snack')) return "🍟";
    return "📦";
  };

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        if (existing.qty >= product.stock) {
          alert("Stok tidak mencukupi!");
          return prev;
        }
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      if (product.stock <= 0) {
        alert("Stok habis!");
        return prev;
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.qty + delta;
            if (newQty > item.stock) {
              alert("Melebihi stok yang ada!");
              return item;
            }
            return { ...item, qty: newQty };
          }
          return item;
        })
        .filter((item) => item.qty > 0)
    );
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    
    setIsProcessing(true);
    const now = new Date();
    const invoiceNo = `INV-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;
    
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart,
          invoiceNo,
          totalAmount: total,
          paymentMethod: selectedMethod,
          customerName,
          customerPhone
        })
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Gagal memproses transaksi");
      }

      const newReceipt = {
        items: [...cart],
        subtotal,
        tax,
        total,
        invoiceNo,
        paymentMethod: selectedMethod,
        date: now.toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }),
        customerName
      };

      setReceiptData(newReceipt);
      setShowReceipt(true);
      setCart([]);
      setCustomerName("");
      setCustomerPhone("");
    } catch (error: any) {
      alert("Error: " + error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex h-screen flex-col bg-[#050505] font-sans text-zinc-100 relative overflow-hidden">
      
      {/* Premium Background Orbs */}
      <div className="absolute top-0 left-[-10%] w-[50%] h-[50%] rounded-full bg-teal-900/10 blur-[120px] pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-0 right-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-900/10 blur-[120px] pointer-events-none mix-blend-screen"></div>

      {/* Header */}
      <header className="relative z-10 flex h-20 items-center justify-between border-b border-white/5 bg-black/40 backdrop-blur-2xl px-8 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 font-bold text-black shadow-[0_0_15px_rgba(45,212,191,0.3)]">
            🏪
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white leading-tight">SmartPOS Kasir</h1>
            <p className="text-[10px] text-teal-400 uppercase tracking-widest font-bold">Live System Aktif</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 bg-zinc-900/50 border border-white/5 rounded-full px-4 py-2 text-xs font-mono text-zinc-400 mr-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Terhubung ke Database
          </div>
          <Link
            href="/dashboard"
            className="rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition-all backdrop-blur-md"
          >
            Kembali ke Dashboard
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="relative z-10 flex flex-1 overflow-hidden">
        
        {/* Left Side: Product Catalog */}
        <div className="flex flex-1 flex-col p-6 overflow-hidden">
          {/* Search bar */}
          <div className="mb-6 max-w-2xl">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">🔍</span>
              <input
                type="text"
                placeholder="Cari menu Kopi, Roti, Makanan..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/5 pl-12 pr-4 py-4 text-sm font-medium placeholder-zinc-500 text-white focus:border-teal-500 focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-all backdrop-blur-md shadow-inner"
              />
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 pb-20">
              {filteredProducts.map((p) => (
                <button
                  key={p.id}
                  onClick={() => addToCart(p)}
                  disabled={p.stock <= 0}
                  className={`group relative flex flex-col items-center justify-center rounded-2xl border border-white/5 p-5 text-center transition-all duration-300 overflow-hidden ${p.stock > 0 ? 'bg-zinc-900/40 hover:bg-zinc-800/80 hover:border-teal-500/50 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(0,0,0,0.5)]' : 'bg-zinc-900/20 opacity-50 cursor-not-allowed'}`}
                >
                  {/* Decorative Background Icon */}
                  <div className="absolute -bottom-6 -right-6 text-8xl opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all duration-500 pointer-events-none grayscale group-hover:grayscale-0">{getIcon(p.category)}</div>
                  
                  <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-teal-500/10 to-emerald-500/10 border border-teal-500/20 flex items-center justify-center text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                    {getIcon(p.category)}
                  </div>
                  <span className="text-[10px] font-bold tracking-wider text-teal-400 bg-teal-500/10 rounded-full px-2 py-0.5 mb-2">
                    {p.category}
                  </span>
                  <span className="font-bold text-white text-sm mb-2 leading-snug">{p.name}</span>
                  <div className="mt-auto flex flex-col items-center w-full">
                    <span className="text-base text-white font-mono font-bold bg-black/30 w-full py-1.5 rounded-lg border border-white/5">Rp {p.price.toLocaleString("id-ID")}</span>
                    <span className="text-[10px] text-zinc-500 mt-2 font-medium">Stok: <span className={p.stock > 10 ? 'text-emerald-500' : 'text-red-500'}>{p.stock}</span></span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Cart Summary */}
        <div className="w-[400px] border-l border-white/5 bg-black/60 backdrop-blur-2xl flex flex-col justify-between shadow-[-20px_0_40px_rgba(0,0,0,0.5)] z-20">
          
          <div className="px-6 py-5 border-b border-white/10 flex justify-between items-center bg-zinc-900/40">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span>🛒</span> Pesanan Saat Ini
            </h2>
            <span className="bg-teal-500 text-black text-xs font-bold px-2.5 py-1 rounded-full">{cart.reduce((a,b)=>a+b.qty,0)} Item</span>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-3 custom-scrollbar">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-zinc-500 opacity-60">
                <div className="text-6xl mb-4 grayscale opacity-50">🛍️</div>
                <p className="text-sm font-medium">Belum ada produk yang dipilih</p>
                <p className="text-xs mt-1">Klik menu untuk menambahkan</p>
              </div>
            ) : (
              <div className="space-y-3 animate-in fade-in duration-300">
                {cart.map((item) => (
                  <div key={item.id} className="flex flex-col bg-zinc-900/60 p-3 rounded-xl border border-white/5 hover:border-teal-500/30 transition-colors shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-sm text-white pr-2">{item.name}</h4>
                      <p className="text-sm font-mono text-teal-400 font-bold whitespace-nowrap">Rp {(item.price * item.qty).toLocaleString("id-ID")}</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-zinc-500 font-mono">@ Rp {item.price.toLocaleString("id-ID")}</span>
                      <div className="flex items-center gap-3 bg-black/50 border border-white/5 rounded-lg p-1">
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          className="h-7 w-7 rounded-md bg-zinc-800 text-white hover:bg-red-500/20 hover:text-red-400 flex items-center justify-center font-bold text-sm transition-colors"
                        >
                          -
                        </button>
                        <span className="text-sm font-bold w-4 text-center text-white">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, 1)}
                          className="h-7 w-7 rounded-md bg-zinc-800 text-white hover:bg-teal-500/20 hover:text-teal-400 flex items-center justify-center font-bold text-sm transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Checkout billing details */}
          <div className="bg-zinc-950/80 border-t border-white/10 p-6 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
            
            {/* Customer Info */}
            <div className="mb-4 space-y-2">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">Data Pelanggan</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Nama Pelanggan"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-xs text-white placeholder-zinc-500 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-all"
                />
                <input
                  type="text"
                  placeholder="No. HP"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-xs text-white placeholder-zinc-500 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-all"
                />
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="mb-5">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-2">Metode Pembayaran</span>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { name: "Tunai", icon: "💵" },
                  { name: "QRIS", icon: "📱" },
                  { name: "Debit", icon: "💳" },
                  { name: "Transfer", icon: "🏦" }
                ].map((m) => (
                  <button
                    key={m.name}
                    onClick={() => setSelectedMethod(m.name)}
                    className={`flex flex-col items-center justify-center rounded-xl py-2 gap-1 text-[10px] font-bold transition-all border cursor-pointer ${
                      selectedMethod === m.name
                        ? "bg-teal-500/10 border-teal-500 text-teal-400 shadow-[0_0_15px_rgba(45,212,191,0.2)] scale-105"
                        : "bg-zinc-900/50 border-white/5 text-zinc-400 hover:bg-white/5 hover:border-white/10 hover:text-white"
                    }`}
                  >
                    <span className="text-lg">{m.icon}</span>
                    {m.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 bg-black/40 border border-white/5 rounded-xl p-4 mb-5">
              <div className="flex justify-between text-xs text-zinc-400">
                <span>Subtotal ({cart.reduce((a,b)=>a+b.qty,0)} item)</span>
                <span className="font-mono">Rp {subtotal.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-xs text-zinc-400">
                <span>Pajak (10%)</span>
                <span className="font-mono">Rp {tax.toLocaleString("id-ID")}</span>
              </div>
              <div className="w-full h-px bg-white/10 my-2 border-t border-dashed border-white/5"></div>
              <div className="flex justify-between items-end">
                <span className="text-sm font-bold text-white uppercase tracking-wider">Total</span>
                <span className="text-2xl font-bold text-teal-400 font-mono leading-none">Rp {total.toLocaleString("id-ID")}</span>
              </div>
            </div>

            <button
              disabled={cart.length === 0 || isProcessing}
              className="group relative w-full rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-500 py-4 text-center text-sm font-bold text-black hover:scale-[1.02] transition-all disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(45,212,191,0.3)] hover:shadow-[0_0_30px_rgba(45,212,191,0.5)] cursor-pointer overflow-hidden"
              onClick={handleCheckout}
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isProcessing ? 'Memproses...' : `Bayar Sekarang →`}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Premium Invoice Receipt Modal */}
      {showReceipt && receiptData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
          <div className="relative w-full max-w-sm rounded-3xl bg-zinc-100 shadow-[0_0_50px_rgba(45,212,191,0.3)] animate-in zoom-in-95 slide-in-from-bottom-10 duration-500 overflow-hidden text-zinc-900">
            
            {/* Modal Header */}
            <div className="bg-teal-500 pt-8 pb-10 px-6 text-center relative">
               <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl mb-4 shadow-xl">
                 ✅
               </div>
               <h3 className="text-2xl font-black text-black tracking-tight">Pembayaran Sukses</h3>
               <p className="text-sm font-semibold text-black/70 mt-1">Kembalian: Rp 0</p>
            </div>

            {/* Receipt Zigzag top */}
            <div className="h-4 w-full bg-[radial-gradient(circle,transparent_4px,#f4f4f5_4px)] bg-[length:16px_16px] -mt-2 relative z-10 flex"></div>
            
            {/* Receipt Body */}
            <div className="bg-zinc-100 px-8 pb-8 pt-4 font-mono text-xs">
              <div className="text-center mb-6">
                <h4 className="text-base font-bold uppercase tracking-widest text-zinc-800">SmartPOS PRO</h4>
                <p className="text-[10px] text-zinc-500 mt-1">Jl. Jenderal Sudirman No. 45<br/>Jakarta Selatan, Indonesia</p>
              </div>

              <div className="space-y-1.5 text-zinc-600 mb-6 border-b border-dashed border-zinc-400 pb-4">
                <div className="flex justify-between"><span>No. Bukti</span><span className="font-bold text-zinc-900">{receiptData.invoiceNo}</span></div>
                <div className="flex justify-between"><span>Tanggal</span><span>{receiptData.date}</span></div>
                <div className="flex justify-between"><span>Kasir</span><span>Administrator</span></div>
                <div className="flex justify-between"><span>Tipe Bayar</span><span className="font-bold uppercase">{receiptData.paymentMethod}</span></div>
                {receiptData.customerName && (
                  <div className="flex justify-between"><span>Pelanggan</span><span className="font-bold">{receiptData.customerName}</span></div>
                )}
              </div>

              <div className="space-y-3 mb-6">
                <div className="grid grid-cols-12 font-bold text-zinc-800 border-b border-dashed border-zinc-400 pb-2">
                  <div className="col-span-6">Item</div>
                  <div className="col-span-2 text-center">Qty</div>
                  <div className="col-span-4 text-right">Sub</div>
                </div>
                {receiptData.items.map((item, idx) => (
                  <div key={idx} className="grid grid-cols-12 text-zinc-700">
                    <div className="col-span-6 pr-2 whitespace-nowrap overflow-hidden text-ellipsis">{item.name}</div>
                    <div className="col-span-2 text-center">{item.qty}</div>
                    <div className="col-span-4 text-right">{(item.qty * item.price).toLocaleString("id-ID")}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 text-zinc-600 border-t border-dashed border-zinc-400 pt-4 mb-6">
                <div className="flex justify-between"><span>Subtotal</span><span>Rp {receiptData.subtotal.toLocaleString("id-ID")}</span></div>
                <div className="flex justify-between"><span>Pajak (10%)</span><span>Rp {receiptData.tax.toLocaleString("id-ID")}</span></div>
                <div className="flex justify-between text-base font-black text-zinc-900 mt-2 pt-2 border-t border-zinc-300">
                  <span>TOTAL</span>
                  <span>Rp {receiptData.total.toLocaleString("id-ID")}</span>
                </div>
              </div>

              {/* Barcode Mockup */}
              <div className="flex flex-col items-center justify-center pt-2">
                <div className="w-48 h-10 flex gap-[2px]">
                   {[...Array(40)].map((_, i) => (
                     <div key={i} className="h-full bg-zinc-800" style={{ width: `${Math.random() * 4 + 1}px` }}></div>
                   ))}
                </div>
                <span className="text-[10px] tracking-[0.3em] mt-2 text-zinc-500">{receiptData.invoiceNo.replace(/\D/g,'')}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 p-4 bg-zinc-200 border-t border-zinc-300">
              <button
                onClick={() => alert("Mencetak struk ke printer thermal...")}
                className="flex-[1] rounded-xl bg-white border border-zinc-300 hover:bg-zinc-50 py-3 text-xs font-bold text-zinc-800 transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-2"
              >
                🖨️ Cetak
              </button>
              <button
                onClick={() => {
                  setShowReceipt(false);
                  window.location.reload(); // Reload to refresh product stock
                }}
                className="flex-[2] rounded-xl bg-zinc-900 hover:bg-zinc-800 py-3 text-xs font-bold text-white transition-colors shadow-lg shadow-zinc-900/20 cursor-pointer"
              >
                Tutup & Transaksi Baru
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Style for Custom Scrollbar */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar:hover::-webkit-scrollbar-thumb {
          background-color: rgba(45, 212, 191, 0.3);
        }
      `}} />
    </div>
  );
}
