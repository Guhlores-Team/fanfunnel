-- FanFunnel go-live: IS EVERY SPIN ACCOUNTED FOR?
--
-- OWNER: at least 6 minutes after pause-play.sql, paste this whole file into the
-- LIVE SQL editor and press Run. It only reads. "ok" on every line: go on.
-- "STOP" on any line: do not merge and do not approve; send it to the developer.
--
-- The old site takes the credit first and records the play afterwards, so a play
-- cut off in between leaves a credit that is neither left nor played. Compare
-- each link: granted = left + played.
select 'Play is paused' as "check",
       case when exists (select 1 from pg_trigger where tgrelid = 'public.fan_passes'::regclass and tgname = 'aa_launch_pause_play' and tgenabled = 'O')
            then 'ok' else 'STOP: play is not paused. Run pause-play.sql first and wait 6 minutes.' end as verdict
union all
select 'Links with a spin that is neither left nor played',
       case when count(*) = 0 then 'ok' else 'STOP: ' || count(*) || ' link(s) have a spin that is not accounted for. Do not go on.' end
  from public.fan_passes p
 where p.spins_granted_total - p.spins_remaining <> (select count(*) from public.spins s where s.fan_pass_id = p.id);
