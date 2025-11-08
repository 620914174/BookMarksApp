//C:\Users\DELL\Desktop\bookmark-app\src\supabase.js

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://rewitfpcfuujvxjdqlgt.supabase.co';
const supabaseKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJld2l0ZnBjZnV1anZ4amRxbGd0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzNTMzMDksImV4cCI6MjA3NzkyOTMwOX0.NEFi--FXIqYT30khAMx2gSKuq8XGZVgehOU82zMS-vk';
// const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
// const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);
