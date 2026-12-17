# MotionInvite: cinematic wedding invitations

Live preview: https://warahgroup.github.io/WEDDING-INVITATION-APP/ (Preview mode until the server is connected: see [GO-LIVE.md](GO-LIVE.md)).

- `web/`: the app (static, no build). Published to GitHub Pages from the `gh-pages` branch.
- `backend/supabase/schema.sql`: database, roles and rules. `backend/worker/`: Cloudflare media Worker with hourly deletion. `backend/test/`: local tests.

---

# MotionInvite: free animated wedding invitations

A free invitation maker with 25 film-style templates (7 cute, 12 temple and traditional, 5 aesthetic, 1 movie trailer), photo and video uploads that delete themselves 3 days after the wedding, a 30-second music loop picker, 12 languages (English, Tamil, Hindi, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi, Odia, Urdu), Google Maps for every venue, and a guest checklist of which functions they will attend.

## What is in this folder

| Path | What it is |
| --- | --- |
| `web/index.html` | The whole app: home, template gallery, builder, guest invitation, replies dashboard |
| `web/js/templates.js` | The 25 templates: animated SVG scenes, colours, fonts, intro and lettering motion |
| `web/js/i18n.js` | Guest-facing words in 12 languages |
| `web/js/app.js` | Film player, builder, music trimmer, uploads, RSVP, wishes, dashboard, 3-day delete rule |
| `web/css/app.css` | Styles and all the motion |
| `backend/supabase/schema.sql` | Database: invitations, media, RSVPs, wishes, with row-level security |
| `backend/worker/` | Cloudflare Worker: uploads to R2, serves media, daily job that deletes media 3 days after the wedding |

## Cinematic engine (added 14 Dec 2026)

- `web/js/worlds.js`: one "world" per template (all 25): opening, camera moves, transitions, text animation, text panel, particles, colour grade, photo layout, frame, decorations and layered SVG art.
- `web/js/cinema.js`: the engine (`window.CINE`): 26 openings, 22 scene transitions, camera presets, parallax (mouse, touch, tilt), one canvas particle system, text reveals, 9 photo layouts.
- `web/css/cinema.css`: styles for all of the above, the music player, timeline, map, RSVP, studio and scene builder.
- `web/js/app.js`: the film player, the Scenes step (reorder, toggle, timing), the Design studio (palettes, fonts, intensity, undo/redo, saved versions) and the media editor (focal point, captions, fit).
- Reduced motion turns openings and camera moves into simple fades; low-end phones get fewer particles and no filters.
- The pre-upgrade app is kept in `backup-v1/web`.
- `web/js/luxe.js` + `web/css/luxe.css` (added later on 14 Dec): the premium art direction. New names, palettes and fonts for all 25 templates, fine gold line art drawn in code (arches, mandalas, gopuram, palace domes, florals), floral corners that sway, small drifting flowers (blossom, rose petal, gold leaf, gilt particles) above photos and video, the couple photo behind the cover, and refined text panels. English is the default language.


## Run it now

Open `web/index.html` through any static server (`npx http-server web`). Everything works on one device: data in localStorage, photos, videos and music in IndexedDB. The 3-day rule also runs on this device: when the app opens after the last function date + 3 days, it removes the media.

## Go live for free (about 30 minutes)

1. **Supabase** (free plan): create a project, open the SQL editor and run `backend/supabase/schema.sql`. Turn on Phone (OTP) and Google sign-in under Authentication.
2. **Cloudflare R2** (10 GB free, no egress fees): create a bucket named `motioninvite-media`.
3. **Worker**: in `backend/worker`, set `APP_ORIGIN` and `SUPABASE_URL` in `wrangler.toml`, then run `npx wrangler secret put SUPABASE_SERVICE_KEY`, `npx wrangler secret put SUPABASE_ANON_KEY` and `npx wrangler deploy`. The cron trigger deletes media every night.
4. **Web app**: deploy `web/` to Cloudflare Pages or Vercel (free). Point the app's save, upload and RSVP calls at Supabase and the Worker (the next build step: swap the `S`/`DB` local storage layer in `app.js` for Supabase calls and `fetch('/upload')`).

## Free-tier capacity

Photos are shrunk to about 300 KB and videos capped at 60 MB on upload. At roughly 15 MB per invitation, 10 GB of R2 holds about 600 live invitations at once; the nightly delete keeps space free.

## Notes

- Templates are original artwork drawn in code; no third-party template code is copied.
- Couples should only upload music they have the right to share.

## Version 3: admin, guest experience, media and privacy (14 Dec 2026)
- Guided 8-step editor, 3 photo slots + 1 video + 1 Mahal photo with marked samples, new screen order (date on screen 3), dedicated video screen, fixed guest bottom bar with Maps, events with descriptions, named RSVP + dashboard filters, privacy policy page.
- Server: Google sign-in, roles (couple / Content Review Admin / main admin) enforced in the database, guest links, hourly media deletion. Setup and test notes: see GO-LIVE.md.
- Previous version kept in backup-v2-luxe/.
