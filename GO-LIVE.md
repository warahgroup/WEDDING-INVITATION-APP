# MotionInvite: going live (Google sign-in, roles, guest links, media deletion)

Everything below is free-tier. Without these steps the app runs in **Preview mode**: it works on one device, with no sign-in, no sharing and no server. Nothing is faked: the sign-in button and guest links only appear once the server is connected.

## What you need (all free)
1. A **Supabase** project (database + Google sign-in): https://supabase.com
2. A **Cloudflare** account (R2 storage for photos/videos + the media Worker + Pages hosting): https://dash.cloudflare.com
3. A **Google Cloud** OAuth client (so "Continue with Google" works): https://console.cloud.google.com

## 1. Database (Supabase)
1. Create a project. Note the **Project URL** and the **anon public key** (Project settings > API) and the **service_role key** (keep secret).
2. SQL editor > New query > paste `backend/supabase/schema.sql` > Run.
3. After you sign in once with Google (step 5), make yourself the main admin:
   `update profiles set role = 'admin' where email = 'YOUR-GOOGLE-EMAIL';`
   From then on you assign roles (Couple, Content Review Admin, Main admin) on the app's **Admin** page.

## 2. Google sign-in
1. Google Cloud > APIs & Services > Credentials > Create OAuth client ID > Web application.
2. Authorised redirect URI: `https://YOUR-PROJECT.supabase.co/auth/v1/callback`
3. Supabase > Authentication > Providers > Google: turn on, paste the client ID and secret.
4. Supabase > Authentication > URL configuration: Site URL = your app address (`https://warahgroup.github.io/WEDDING-INVITATION-APP/`), and add the same address to Redirect URLs.

## 3. Media storage and Worker (Cloudflare)
```
cd backend/worker
npx wrangler login
npx wrangler r2 bucket create motioninvite-media
# edit wrangler.toml: APP_ORIGIN = "https://warahgroup.github.io", SUPABASE_URL = your project URL
npx wrangler secret put SUPABASE_SERVICE_KEY   # paste the service_role key
npx wrangler secret put SUPABASE_ANON_KEY      # paste the anon key
npx wrangler deploy
```
Note the Worker address it prints (`https://motioninvite-media.<you>.workers.dev`). The hourly cron for deletion is set in `wrangler.toml`.

## 4. App settings
Edit `web/js/config.js`:
```
window.IR_CONFIG = { supabaseUrl: 'https://YOUR-PROJECT.supabase.co', supabaseAnonKey: 'ANON KEY', mediaUrl: 'https://motioninvite-media.<you>.workers.dev' };
```
The anon key is meant to be public; the database rules protect the data.
Also set `adminWhatsApp` (your number) so custom design requests (₹299) can reach you before the server is connected; once it is, requests are listed on the Admin page.

## 5. Host the app (already done: GitHub Pages from the gh-pages branch; after editing config.js, update that branch)
Cloudflare Pages > Create > Upload assets > upload the `web` folder. Open it, sign in with Google, then run the admin SQL from step 1.

## Who can do what (enforced by the database and the Worker, not by hiding buttons)
| | Couple (user) | Content Review Admin | Main admin | Guest (no sign-in) |
|---|---|---|---|---|
| Create / edit / delete own invitations | yes | no | own only | no |
| See other people's invitations | no | text only, via review page | yes (read) | only a published one, by its link |
| See photos / videos / music records | own only | no | yes (deletion status) | files of the invitation they were sent |
| See guest replies | own invitations only | no | no | no (can only send their own) |
| Manage users and roles | no | no | yes | no |
| Run / retry media deletion | no | no | yes | no |

## Media deletion
- Each file stores its upload time and its deletion time: 00:00 on (wedding date + 3 days) in the wedding's time zone. Changing the wedding date moves it.
- From that moment the Worker refuses to serve the file. The hourly job deletes the file from R2, marks the record deleted, logs the run, retries failures up to 5 times; the Admin page shows status, failures, recent runs, and has "Run deletion now" and "Retry failed deletions".
- Text, guest replies and blessings are kept.

## Tests (run on a local copy of the stack)
`backend/test/` has the local stand-in (Postgres 16 + `supabase-stub.sql`, PostgREST 12 behind `gateway.js`, the Worker in `wrangler dev --local` with R2 emulation):
- `backend.test.js`: 74 checks (roles, isolation, uploads and limits, guest link, RSVP rules, reviewer restrictions, deletion timing, time zones, R2 file removal, idempotency, retries, admin actions).
- `ui.test.js`: 35 checks in a real browser (sign-in gate, Google redirect handling, uploads to R2, 30-second music clip, publishing, guest link on another device, named RSVP saved to the database, dashboard, isolation, review page, admin roles and deletion run, sign out).
What could not be tested here: Google's own sign-in screen and the real Supabase/Cloudflare services (no accounts in this environment). The tests use the same requests those services receive.
