import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export interface GuestRecord {
  id: string;
  name: string;
  guest_code?: string | null;
  created_at?: string;
}

export interface RsvpRecord {
  id: string;
  guest_id: string;
  attendance: string;
  number_of_guests: number;
  message: string | null;
  created_at: string;
  updated_at?: string;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured =
  Boolean(supabaseUrl) &&
  Boolean(supabaseAnonKey) &&
  !supabaseUrl?.includes("your-project-id") &&
  !supabaseAnonKey?.includes("your-supabase-anon-key");

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured || !supabaseUrl || !supabaseAnonKey) {
    return null;
  }
  if (!cachedClient) {
    cachedClient = createClient(supabaseUrl, supabaseAnonKey);
  }
  return cachedClient;
}
