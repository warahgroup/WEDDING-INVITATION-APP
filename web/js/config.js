/* Server settings. Leave empty to run in Preview mode (everything stays on this device, no sign-in).
   Fill in after following README "Go live": your Supabase project URL and anon key, and the media Worker URL. */
window.IR_CONFIG = {
  supabaseUrl: '',      // e.g. https://abcdefgh.supabase.co
  supabaseAnonKey: '',  // Supabase > Project settings > API > anon public key (safe to publish; the database rules protect data)
  mediaUrl: '',         // e.g. https://invitereel-media.<your-subdomain>.workers.dev
  adminWhatsApp: ''     // your WhatsApp number: custom design requests (₹299) open a chat to it while the server is not connected
};
