-- Skema Database untuk SmartPOS CRM

-- 1. Tabel Users (Karyawan/Admin)
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL, -- Dalam sistem nyata harus dienkripsi (bcrypt)
  role VARCHAR(20) DEFAULT 'kasir',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Masukkan user admin bawaan (Password: admin123)
INSERT INTO users (name, username, email, password, role) 
VALUES ('Administrator', 'admin', 'admin@smartpos.id', 'admin123', 'admin')
ON CONFLICT DO NOTHING;

-- 2. Tabel Customers (CRM)
CREATE TABLE IF NOT EXISTS customers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  email VARCHAR(100),
  address TEXT,
  member_level VARCHAR(20) DEFAULT 'Bronze',
  point INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Tabel Products (Produk)
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price INTEGER NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Masukkan beberapa produk dummy
INSERT INTO products (name, category, price, stock) VALUES 
('Kopi Gula Aren', 'Minuman', 18000, 50),
('Americano Dingin', 'Minuman', 15000, 40),
('Nasi Goreng Spesial', 'Makanan', 25000, 25),
('Roti Bakar Cokelat Keju', 'Camilan', 18000, 30)
ON CONFLICT DO NOTHING;

-- 4. Tabel Sales (Penjualan / Transaksi)
CREATE TABLE IF NOT EXISTS sales (
  id SERIAL PRIMARY KEY,
  invoice_no VARCHAR(50) UNIQUE NOT NULL,
  total_amount INTEGER NOT NULL,
  payment_method VARCHAR(20) NOT NULL,
  date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Tabel Sale Items (Detail Produk dalam Transaksi)
CREATE TABLE IF NOT EXISTS sale_items (
  id SERIAL PRIMARY KEY,
  sale_id INTEGER REFERENCES sales(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id),
  qty INTEGER NOT NULL,
  price INTEGER NOT NULL,
  total INTEGER NOT NULL
);
