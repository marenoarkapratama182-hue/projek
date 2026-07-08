import postgres from 'postgres';
import { env } from 'process';

const connectionString = env.DIRECT_URL || env.DATABASE_URL;

const sql = postgres(connectionString);

async function run() {
  try {
    await sql`
      ALTER TABLE sales 
      ADD COLUMN IF NOT EXISTS customer_id INTEGER REFERENCES customers(id) ON DELETE SET NULL;
    `;
    console.log("Berhasil menambahkan kolom customer_id di tabel sales!");
  } catch (err) {
    console.error(err);
  } finally {
    await sql.end();
  }
}

run();
