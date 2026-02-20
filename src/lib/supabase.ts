import { createClient, SupabaseClient } from "@supabase/supabase-js"

let _supabase: SupabaseClient | null = null

export function getSupabase(): SupabaseClient {
  if (!_supabase) {
    const supabaseUrl = process.env.SUPABASE_URL
    const supabaseAnonKey = process.env.SUPABASE_ANON_KEY

    if (!supabaseUrl) {
      throw new Error("Missing SUPABASE_URL environment variable")
    }
    if (!supabaseAnonKey) {
      throw new Error("Missing SUPABASE_ANON_KEY environment variable")
    }

    _supabase = createClient(supabaseUrl, supabaseAnonKey)
  }
  return _supabase
}
