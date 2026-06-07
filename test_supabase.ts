import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Load .env.local explicitly since we are not running through Next.js dev server
dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("ERROR: Missing Supabase credentials in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testConnection() {
  console.log("Connecting to Supabase...");
  const { data, error, count } = await supabase.from('scholarships').select('*', { count: 'exact' });

  if (error) {
    console.error("Query failed:", error.message);
    process.exit(1);
  }

  console.log("Connection successful!");
  console.log(`Successfully fetched ${data.length} records from Supabase.`);
  
  if (data.length > 0) {
    console.log("First record snippet:");
    console.log({
      scholarship_name: data[0].scholarship_name,
      provider: data[0].provider,
      deadline: data[0].deadline
    });
  }
}

testConnection();
