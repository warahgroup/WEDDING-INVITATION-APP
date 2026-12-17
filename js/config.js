/* Server settings. Leave empty to run in Preview mode (everything stays on this device, no sign-in).
   Fill in after following README "Go live": your Supabase project URL and anon key, and the media Worker URL. */
window.IR_CONFIG = {
  supabaseUrl: 'https://djgvocpxchyxldmwifcz.supabase.co',      // e.g. https://abcdefgh.supabase.co
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRqZ3ZvY3B4Y2h5eGxkbXdpZmN6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0OTMzMjAsImV4cCI6MjExMzA2OTMyMH0.03lHiYdQp6QNnB217vZhBMlphDyAznQQO5fxvewxHcw',  // Supabase > Project settings > API > anon public key (safe to publish; the database rules protect data)
  mediaUrl: '',         // empty until Cloudflare is set up: sign-in, invitations and RSVPs work; photos/videos stay on the couple's device. e.g. https://motioninvite-media.<your-subdomain>.workers.dev
  adminWhatsApp: '918754642928'     // WhatsApp only, no calls. Your WhatsApp number: custom design requests (₹299) open a chat to it while the server is not connected
};
