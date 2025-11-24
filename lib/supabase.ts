import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://viyztrxkhyhcuwppekmx.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZpeXp0cnhraHloY3V3cHBla214Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM5MTc1MjEsImV4cCI6MjA3OTQ5MzUyMX0.oDXWeSkfYssZlwKlie4HUYXvMJH0aEml-QqoSzeG5zA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);