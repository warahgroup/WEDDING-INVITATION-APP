-- MotionInvite media on Supabase Storage (free plan, no card). Run once in the SQL editor after schema.sql.
-- Files live in the private bucket "media". Nobody reads it directly: the "media" Edge Function checks
-- ownership on upload and the deletion time on every download, with the service key it gets from Supabase.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', false, 25000000,
        array['image/webp','image/jpeg','image/png','video/mp4','video/webm','video/quicktime',
              'audio/wav','audio/x-wav','audio/mpeg','audio/mp4','audio/aac','audio/ogg','audio/webm'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit,
                               allowed_mime_types = excluded.allowed_mime_types;
-- no storage.objects policies: anon and signed-in users get no direct access to the bucket.

-- hourly deletion job: 00:00 on (wedding date + 3) in the wedding's time zone, checked at :05 every hour
create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.unschedule(jobid) from cron.job where jobname = 'motioninvite-media-deletion';
select cron.schedule('motioninvite-media-deletion', '5 * * * *', $job$
  select net.http_post(
    url := 'https://djgvocpxchyxldmwifcz.supabase.co/functions/v1/media/cron',
    headers := '{"content-type":"application/json"}'::jsonb,
    body := '{}'::jsonb,
    timeout_milliseconds := 60000)
$job$);
