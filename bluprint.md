# Blueprint Aplikasi Kasir & CRM UMKM

## Nama Proyek
**SmartPOS CRM**  
Aplikasi Point of Sale (POS) dan Customer Relationship Management (CRM) berbasis web untuk UMKM.

---

# Tujuan

Membantu UMKM mengelola seluruh operasional bisnis dalam satu aplikasi, meliputi:

- Penjualan (Kasir)
- Pelanggan (CRM)
- Produk
- Stok
- Pembelian
- Supplier
- Keuangan
- Laporan
- Karyawan
- Multi Cabang (Opsional)
- Membership
- Loyalty Point
- WhatsApp Reminder
- Dashboard Bisnis

---

# Teknologi

## Frontend

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Shadcn UI
- React Hook Form
- Zod
- TanStack Query
- Zustand
- Recharts
- React Table

---

## Backend

Menggunakan Next.js

- Route Handler (API)
- Server Actions
- Middleware
- JWT Authentication
- RBAC (Role Based Access)
- Upload File
- Cron Job

---

## Database

Supabase

- PostgreSQL
- Authentication
- Storage
- Row Level Security
- Realtime
- Edge Function (Opsional)

---

# Struktur Project

```
app/
│
├── auth/
├── dashboard/
├── kasir/
├── produk/
├── kategori/
├── pelanggan/
├── supplier/
├── pembelian/
├── penjualan/
├── invoice/
├── stok/
├── laporan/
├── karyawan/
├── setting/
├── profile/
└── api/
```

---

# Hak Akses

## Owner

Semua akses.

---

## Admin

- Kasir
- Produk
- CRM
- Laporan
- Pembelian

---

## Kasir

- Transaksi
- Pelanggan
- Invoice

---

## Gudang

- Produk
- Supplier
- Pembelian
- Stock Opname

---

# Modul Dashboard

## Ringkasan

- Total Penjualan Hari Ini
- Pendapatan Hari Ini
- Pendapatan Bulanan
- Produk Terjual
- Total Customer
- Customer Baru
- Hutang Customer
- Piutang
- Produk Hampir Habis

---

## Grafik

- Penjualan Mingguan
- Penjualan Bulanan
- Produk Terlaris
- Customer Teraktif
- Cashflow

---

# Modul Kasir

## Halaman Kasir

Fitur

- Cari Produk
- Scan Barcode
- Tambah Qty
- Diskon
- Pajak
- Catatan
- Pilih Pelanggan
- Pilih Kasir
- Pilih Gudang
- Pilih Cabang

Metode Pembayaran

- Tunai
- Transfer
- QRIS
- Debit
- Kredit
- E-Wallet
- Split Payment

Output

- Invoice
- Struk Thermal
- PDF

---

# Modul Produk

## Data Produk

Field

- Nama
- SKU
- Barcode
- Kategori
- Brand
- Supplier
- Harga Modal
- Harga Jual
- Minimal Stok
- Berat
- Satuan
- Foto

Fitur

- CRUD
- Import Excel
- Export Excel
- Generate Barcode
- Print Barcode
- Multiple Image

---

# Modul Kategori

- CRUD
- Parent Category
- Icon
- Warna

---

# Modul Supplier

Field

- Nama
- Alamat
- Email
- WhatsApp
- NPWP
- PIC

Fitur

- Riwayat Pembelian
- Hutang Supplier

---

# Modul Customer (CRM)

## Profil Customer

- Nama
- Nomor HP
- Email
- Alamat
- Tanggal Lahir
- Jenis Kelamin
- Pekerjaan
- Foto

---

## Riwayat

- Total Belanja
- Jumlah Invoice
- Produk Favorit
- Rata-rata Pembelian

---

## Loyalty

- Point
- Membership
- Voucher
- Reward

---

## Segmentasi

- Platinum
- Gold
- Silver
- Bronze

---

## Reminder

- Ulang Tahun
- Promo
- Tagihan
- Follow Up

---

# Modul Membership

Level

- Bronze
- Silver
- Gold
- Platinum

Benefit

- Diskon
- Cashback
- Point
- Voucher

---

# Modul Penjualan

Data

- Nomor Invoice
- Customer
- Kasir
- Cabang
- Total
- Pajak
- Diskon
- Status

Fitur

- Refund
- Retur
- Void
- Cetak Invoice
- Download PDF

---

# Modul Pembelian

Data

- Supplier
- Produk
- Qty
- Harga
- Total
- Pajak

Fitur

- Draft
- Approval
- Penerimaan Barang

---

# Modul Inventory

Fitur

- Stock In
- Stock Out
- Transfer Gudang
- Stock Opname
- Adjustment

---

# Modul Keuangan

Kas

- Kas Masuk
- Kas Keluar

Pengeluaran

- Gaji
- Operasional
- Listrik
- Internet
- Sewa

Pendapatan

- Penjualan
- Jasa

---

# Modul Invoice

Status

- Draft
- Lunas
- Belum Lunas
- Jatuh Tempo

Fitur

- PDF
- Print
- WhatsApp
- Email

---

# Modul WhatsApp

- Invoice
- Reminder
- Promo
- Broadcast
- Ulang Tahun
- Follow Up

---

# Modul Laporan

## Penjualan

- Harian
- Mingguan
- Bulanan
- Tahunan

---

## Produk

- Produk Terlaris
- Produk Tidak Laku
- Margin Produk

---

## Customer

- Customer Baru
- Customer Aktif
- Customer Terbaik

---

## Keuangan

- Laba Rugi
- Cash Flow
- Omzet
- Pengeluaran

---

## Inventory

- Stok
- Barang Masuk
- Barang Keluar
- Stock Opname

---

# Modul Karyawan

Field

- Nama
- Jabatan
- Username
- Password
- Role

Hak Akses

- Dashboard
- Kasir
- Produk
- CRM
- Pembelian
- Laporan

---

# Modul Pengaturan

- Profil Toko
- Logo
- Alamat
- Pajak
- Printer
- Barcode
- QRIS
- Backup Database
- Restore Database

---

# Database (Supabase)

## users

- id
- name
- email
- role

---

## customers

- id
- name
- phone
- email
- address
- member_level
- point

---

## suppliers

- id
- name
- phone
- address

---

## categories

- id
- name

---

## products

- id
- category_id
- supplier_id
- sku
- barcode
- name
- purchase_price
- selling_price
- stock
- minimum_stock

---

## purchases

- id
- supplier_id
- user_id
- total
- status

---

## purchase_items

- id
- purchase_id
- product_id
- qty
- price

---

## sales

- id
- customer_id
- cashier_id
- invoice
- total
- discount
- tax
- payment_method
- payment_status

---

## sale_items

- id
- sale_id
- product_id
- qty
- price

---

## stock_movements

- id
- product_id
- type
- qty
- description

---

## expenses

- id
- category
- amount
- description

---

## loyalty_points

- id
- customer_id
- point
- type

---

## activity_logs

- id
- user_id
- activity
- created_at

---

# Integrasi

- Supabase Auth
- Supabase Storage
- Midtrans
- QRIS
- WhatsApp API
- Email SMTP
- Thermal Printer
- Barcode Scanner

---

# Roadmap Pengembangan

## Versi 1.0

- Login
- Dashboard
- Kasir
- Produk
- Pelanggan
- Supplier
- Pembelian
- Invoice
- Laporan

---

## Versi 2.0

- CRM Lengkap
- Loyalty Point
- Membership
- WhatsApp
- Multi User
- Role Permission

---

## Versi 3.0

- Multi Cabang
- Mobile App
- PWA
- AI Sales Prediction
- AI CRM Recommendation
- Forecast Penjualan
- Integrasi Marketplace
- Integrasi Akuntansi

---

# Target Pengguna

- Toko Kelontong
- Minimarket
- Toko Bangunan
- Toko Elektronik
- Toko Fashion
- Apotek
- Bengkel
- Laundry
- Coffee Shop
- Restoran
- Salon
- Barbershop
- Klinik
- UMKM Makanan
- Distributor
- Grosir

---

# Arsitektur Sistem

```text
                Client Browser
                       │
               Next.js Frontend
                       │
        ┌──────────────┼──────────────┐
        │              │              │
 Next.js API      Server Actions   Middleware
        │              │              │
        └──────────────┼──────────────┘
                       │
             Supabase PostgreSQL
                       │
        ┌──────────────┼──────────────┐
        │              │              │
   Authentication   Storage     Realtime
```

---

# Prinsip Desain

- Clean Architecture
- Responsive Design
- Mobile First
- Modular Components
- Secure Authentication
- Role-Based Access Control (RBAC)
- Audit Log
- High Performance
- Offline-ready (PWA pada versi lanjutan)
- Mudah dikembangkan untuk kebutuhan UMKM yang terus berkembang.