/* ==========================================================================
   NOLI'S CLOSET — Supabase connection
   Paste the two values from your Supabase project (Settings > API) below.
   This file is public: never put a service_role or secret key here.
   Until both are filled in, the shop uses the local catalogue in data.js.
   ========================================================================== */

window.SUPABASE_CONFIG = {
  url: "https://ftmjffwgymdprcjvzvbj.supabase.co", // e.g. "https://abcdefghijklmnop.supabase.co"
  anonKey: "sb_publishable_0Biel54DtRUIkqq9fVX06w_5VcsZCyZ", // the publishable key (or legacy "anon" key)

  // Only these signed-in emails may open admin.html and change the shop.
  // Keep this list identical to the emails in supabase-schema.sql (is_admin).
  adminEmails: ["joeghartey419@gmail.com"],
};
