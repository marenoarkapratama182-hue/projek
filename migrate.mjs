import postgres from 'postgres';
import fs from 'fs';

const url = process.env.DIRECT_URL || process.env.DATABASE_URL;

if (!url) {
  console.error("No database URL found in environment variables.");
  process.exit(1);
}

const sql = postgres(url, { max: 1 });

async function migrate() {
  try {
    console.log('Connecting to database...');
    const schema = fs.readFileSync('./database/schema.sql', 'utf8');
    console.log('Running schema.sql...');
    await sql.unsafe(schema);
    console.log('Migration completed successfully.');
  } catch (err) {
    console.error('Migration failed:', err);
  } finally {
    await sql.end();
  }
}

migrate();
