-- FanFunnel go-live, step 2 of 2: RESUME PLAY.
--
-- OWNER: paste this whole file into the LIVE SQL editor and press Run once the
-- new version is live, or if the go-live is called off. You should see
-- "play is on". It only removes what pause-play.sql added; running it twice is
-- harmless.
begin;
drop trigger if exists aa_launch_pause_play on public.fan_passes;
drop function if exists public.launch_pause_play();
commit;
select 'play is on' as result;
