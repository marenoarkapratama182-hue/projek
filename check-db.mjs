import postgres from 'postgres';
import { env } from 'process';
const sql = postgres(env.DIRECT_URL || env.DATABASE_URL);

async function run() {
  const custs = await sql`SELECT * FROM customers`;
  console.log("CUSTOMERS:", custs);
  const sales = await sql`SELECT * FROM sales`;
  console.log("SALES:", sales);
  await sql.end();
}
run();
