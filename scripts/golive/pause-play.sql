-- FanFunnel go-live, step 1 of 2: PAUSE PLAY.
--
-- OWNER: paste this whole file into the LIVE SQL editor and press Run, only on
-- go-live day and only when the guide says so. You should see "play is paused".
-- Then wait at least 6 minutes and run check-play.sql: only its "ok" allows the
-- database update.
--
-- It changes no fan, spin or balance. While it is on, nothing can spend a spin
-- (a fan who tries is told no spin is available and keeps the credit), while a
-- refund, a grant, or taking a grant back still works (taking a grant back lowers
-- the granted total too; a play never does). It stays on through the update and on the new
-- version until resume-play.sql removes it, so a play can never start on the
-- old site and end after the database has changed. The wait lets plays that
-- had already started finish or refund (a request is expected to live 5 minutes at most; check-play.sql is the proof).
--
-- A permission change would not do: migration 0049 re-creates claim_spin and
-- grants it again halfway through the update.
begin;
create or replace function public.launch_pause_play()
returns trigger language plpgsql set search_path = public, pg_temp as $$
begin
  raise exception 'play is paused for the release' using errcode = '55000';
end $$;
revoke execute on function public.launch_pause_play() from public, anon, authenticated, service_role;
drop trigger if exists aa_launch_pause_play on public.fan_passes;
create trigger aa_launch_pause_play before update on public.fan_passes
  for each row when (new.spins_remaining < old.spins_remaining and new.spins_granted_total >= old.spins_granted_total) execute function public.launch_pause_play();
commit;
select 'play is paused' as result;
