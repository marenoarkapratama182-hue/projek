import { NextResponse } from "next/server";
import sql from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { items, invoiceNo, totalAmount, paymentMethod, customerName, customerPhone } = body;

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Keranjang kosong" }, { status: 400 });
    }

    // Execute everything in a transaction
    await sql.begin(async (transaction) => {
      let customerId = null;
      
      // Hitung loyalty point sederhana (misal: 1 poin tiap kelipatan Rp 1.000)
      const earnedPoints = Math.floor(totalAmount / 1000);

      if (customerName) {
        if (customerPhone) {
          // Cari customer berdasarkan nomor HP
          const [existingCustomer] = await transaction`
            SELECT id FROM customers WHERE phone = ${customerPhone} LIMIT 1
          `;
          
          if (existingCustomer) {
            customerId = existingCustomer.id;
            // Tambahkan poin ke customer yang sudah ada
            await transaction`UPDATE customers SET point = COALESCE(point, 0) + ${earnedPoints} WHERE id = ${customerId}`;
          } else {
            // Pelanggan baru dengan no HP
            const [newCustomer] = await transaction`
              INSERT INTO customers (name, phone, point) 
              VALUES (${customerName}, ${customerPhone}, ${earnedPoints}) 
              RETURNING id
            `;
            customerId = newCustomer.id;
          }
        } else {
          // Pelanggan baru tanpa no HP
          const [newCustomer] = await transaction`
            INSERT INTO customers (name, point) 
            VALUES (${customerName}, ${earnedPoints}) 
            RETURNING id
          `;
          customerId = newCustomer.id;
        }
      }

      // 1. Insert into sales table
      const [sale] = await transaction`
        INSERT INTO sales (invoice_no, total_amount, payment_method, customer_id)
        VALUES (${invoiceNo}, ${totalAmount}, ${paymentMethod}, ${customerId})
        RETURNING id
      `;

      const saleId = sale.id;

      // 2. Insert into sale_items and update product stock
      for (const item of items) {
        // Calculate total for this item
        const itemTotal = item.qty * item.price;

        // Insert into sale_items
        await transaction`
          INSERT INTO sale_items (sale_id, product_id, qty, price, total)
          VALUES (${saleId}, ${item.id}, ${item.qty}, ${item.price}, ${itemTotal})
        `;

        // Update product stock
        await transaction`
          UPDATE products
          SET stock = stock - ${item.qty}
          WHERE id = ${item.id}
        `;
      }
    });

    return NextResponse.json({ success: true, message: "Transaksi berhasil disimpan" });
  } catch (error: any) {
    console.error("Checkout Error:", error);
    return NextResponse.json({ error: "Gagal memproses transaksi", details: error.message }, { status: 500 });
  }
}
