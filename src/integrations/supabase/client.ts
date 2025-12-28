import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://rldnhsuriyhrltjgdeiv.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJsZG5oc3VyaXlocmx0amdkZWl2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY3NzcxOTMsImV4cCI6MjA4MjM1MzE5M30.AnMqAQ0AzYMduRBNgfyc4YC6VUd94E3aFQqGMCxy2a4'

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Import the supabase client like this:
// For React:
// import { supabase } from "@/integrations/supabase/client";
// For React Native:
// import { supabase } from "@/src/integrations/supabase/client";
