import { createClient } from '@supabase/supabase-js'

// Use fallback values if environment variables are not set
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://lrpprlbuoieuxjposetf.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxycHBybGJ1b2lldXhqcG9zZXRmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcyNzkxNTUsImV4cCI6MjA3Mjg1NTE1NX0.P1CJTuYQbt1c6j7TYbgKHllocWmgVW8pvWl3wr_tfl4'

// Only create client if we have real values
if (supabaseUrl === 'https://lrpprlbuoieuxjposetf.supabase.co' || supabaseAnonKey === 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxycHBybGJ1b2lldXhqcG9zZXRmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcyNzkxNTUsImV4cCI6MjA3Mjg1NTE1NX0.P1CJTuYQbt1c6j7TYbgKHllocWmgVW8pvWl3wr_tfl4') {
  console.warn('Supabase environment variables not configured. Authentication features will not work.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  }
})