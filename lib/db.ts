import postgres from 'postgres';
import { env } from 'process';

const connectionString = env.DATABASE_URL;

// Ensure connectionString is available and we avoid multiple instances in development
const sql = postgres(connectionString || 'postgres://placeholder', {
  max: 10,             // Max number of connections
  idle_timeout: 20,    // Max idle time in seconds
  connect_timeout: 10, // Connection timeout in seconds
  ssl: 'require',      // Wajib untuk koneksi eksternal seperti Vercel ke Supabase
});

export default sql;
