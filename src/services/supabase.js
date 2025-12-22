import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://oriqmtmevyunnvqiqhuw.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9yaXFtdG1ldnl1bm52cWlxaHV3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYzMzg2MjcsImV4cCI6MjA3MTkxNDYyN30.HU7gDGNVKzeWYVScgrnUkaH5rLdQJkFlYB-ZCTcCQ7o";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
