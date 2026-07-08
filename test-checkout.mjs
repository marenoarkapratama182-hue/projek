async function run() {
  try {
    const res = await fetch('http://localhost:3000/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: [{ id: 1, name: 'Kopi Gula Aren', price: 18000, qty: 1 }],
        invoiceNo: 'INV-TEST',
        totalAmount: 18000,
        paymentMethod: 'Tunai',
        customerName: 'Test User',
        customerPhone: '0812'
      })
    });
    console.log("Status:", res.status);
    console.log("Response:", await res.json());
  } catch (err) {
    console.error(err);
  }
}
run();
