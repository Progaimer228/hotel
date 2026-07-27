import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://dxbaxgdwygogjoqzundd.supabase.co' // найдёшь в Project Settings → API
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR4YmF4Z2R3eWdvZ2pvcXp1bmRkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM5NDcyNDIsImV4cCI6MjA5OTUyMzI0Mn0.2FDWh_TurADMAVX2eaQThWhpMYZUZkfTnFvR-RlxLu8' // найдёшь в Project Settings → API

export const supabase = createClient(supabaseUrl, supabaseAnonKey)