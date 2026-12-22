-- FanFunnel go-live pre-check. READ-ONLY: one SELECT, it changes nothing.
--
-- OWNER: paste this whole file into the Supabase SQL editor of the database
-- you are about to update (LIVE, and TEST before it) and press Run. One grid
-- comes back with three columns: check, rows_found, verdict.
--   * Every verdict starts with "ok": go ahead with the update.
--   * Any verdict starts with "STOP": do not update. Copy that line to the
--     developer. Nothing has been changed by running this.
-- "ok (not in this database yet)" means the table or column that check looks
-- at is only created by the update itself; it is fine.
--
-- What it covers (migrations 0039..0074): negative ledger values that the
-- 0052 / 0071 / 0073 CHECKs refuse (0052 drops its CHECK with a warning, then
-- 0073 stops, which would leave the database half-updated); accounts with two
-- agencies (0071) or two access requests (0073); report statuses 0064 cannot
-- convert; every free-text size limit of 0073 (rows over a limit leave that
-- limit switched off); and what the final check of 0073 refuses in the
-- catalog (tables without row security or a policy, wide-open policies,
-- objects of another role, rights granted to PUBLIC, unknown owner-rights
-- functions, by exact signature); columns and functions of 0001..0038 that are
-- missing and that the update does not put back; and settings the update would
-- change (happy hours above 5x, webhooks for an event it does not know). It runs at every migration level from 0038 on: a check whose
-- table or column does not exist yet is skipped, not failed.
--
-- scripts/db/goLivePrecheckProbe.mjs (run by the schema drift check) proves
-- it against a database built to 0038 and one built to 0072, each once clean
-- (all ok) and once with one planted violation per check (all STOP), and
-- against the newest level. Keep the free-text rows equal to the DB-03 rule
-- list of 0073 and the function lists equal to what the migrations create; the probe fails when they drift.
with known(funcs, needed, cols) as (values (
    '_bingo_ready_error(uuid) _commit_bingo_bonus(uuid,jsonb,integer) ' ||
    '_create_pass_grant_core(uuid,uuid,uuid,uuid,text,integer,integer,integer,uuid,text,uuid,integer) ' ||
    '_creator_actor_allowed(uuid,uuid,uuid,text,text) _creator_actor_context_valid(uuid,uuid,uuid,text) ' ||
    '_creator_actor_grant_allowed(uuid,uuid) _creator_actor_grant_allowed(uuid,uuid,uuid,text) ' ||
    '_creator_default_wheel(uuid,uuid) _creator_default_wheel(uuid,uuid,uuid) ' ||
    '_creator_request_finish(uuid,uuid,jsonb) _creator_request_grant_erased() ' ||
    '_creator_request_open(uuid,uuid,uuid,text,text,boolean) _creator_request_receipt(uuid,uuid) ' ||
    '_default_redemption_due() _drop_stale_seat_scopes() _edit_grant_patch_core(uuid,uuid,jsonb) ' ||
    '_fan_import_result(uuid,boolean) _focus_lifecycle() _game_actor_edit_allowed(uuid,uuid) ' ||
    '_game_actor_edit_allowed(uuid,uuid,uuid) _game_feature_allowed(uuid,text) _game_has_min_prizes(uuid) ' ||
    '_game_is_chosen(uuid) _grant_focus_pack_core(uuid,uuid,uuid,uuid,uuid,uuid) ' ||
    '_grant_pass_spins_core(uuid,uuid,uuid,uuid,integer,integer,integer,uuid) _guard_award_cost_snapshot() ' ||
    '_guard_bingo_prize_change() _guard_bingo_state_write() _guard_bingo_wheel_lifecycle() ' ||
    '_guard_campaign_game() _guard_chosen_game_prizes() _guard_creator_application_insert() ' ||
    '_guard_creator_immutable() _guard_game_history_delete() _guard_game_schedule_prizes() ' ||
    '_guard_game_settings() _guard_happy_hour_tenant() _guard_new_game_schedule() _guard_org_name() ' ||
    '_guard_profile_public_fields() _guard_redemption_stock_unit() ' ||
    '_import_fans_durable_core(uuid,uuid,text,jsonb) _is_org_member(uuid) _lock_wheel_focus_fans(uuid,uuid) ' ||
    '_lock_wheel_lifecycle(uuid) _my_confirmed_email() _org_invite_throttled(uuid) _org_owner_state() ' ||
    '_owns_org(uuid) _owns_org_seat(uuid) _preserve_active_admin() _release_fan_focus(uuid) ' ||
    '_resolve_unlock_requests() _resolved_spin_wheel(uuid) _reward_crypto_inventory() ' ||
    '_serialize_active_admins() _session_mfa_satisfied() _spin_attempt_context(uuid) ' ||
    '_spin_attempt_context(uuid,uuid) _spin_attempt_receipt(uuid,boolean) _stamp_actor_attribution() ' ||
    '_sync_org_brief() add_reward_codes(uuid,uuid,jsonb) admin_account_stats() ' ||
    'admin_reserve_account_deletion(uuid) archive_wheel(uuid) attach_spin_reward() ' ||
    'award_fan_referral(uuid,uuid) bootstrap_first_admin(uuid,text) can_act_for(uuid,text) ' ||
    'cancel_fan_focus(uuid,uuid,uuid) cancel_fan_focus(uuid,uuid,uuid,uuid) ' ||
    'cancel_fan_focus(uuid,uuid,uuid,uuid,uuid) cancel_spin_attempt(uuid,text,text,text) ' ||
    'claim_app_error_alert(integer,uuid) claim_spin(text) ' ||
    'commit_spin_attempt(uuid,text,text,jsonb,jsonb,jsonb,jsonb) ' ||
    'create_pass_grant(uuid,uuid,uuid,uuid,text,integer,integer,integer,uuid,text,uuid,integer,uuid) ' ||
    'create_pass_grant(uuid,uuid,uuid,uuid,uuid,text,integer,integer,integer,uuid,text,uuid,integer,uuid) ' ||
    'creator_analytics_summary(uuid,integer) ' ||
    'creator_fan_summaries(uuid,text,timestampwithtimezone,uuid,integer) creator_link_pass(text) ' ||
    'creator_link_tokens(uuid,uuid) creator_media_cap() creator_media_unset_background() ' ||
    'creator_obligations(uuid) creator_redemption_queue(text,text,timestampwithtimezone,uuid,integer,uuid) ' ||
    'creator_redemption_queue(text,text,timestampwithtimezone,uuid,integer,uuid,uuid,uuid) ' ||
    'creator_reports_review_stamp() creator_reports_snapshot() ' ||
    'creator_storage_account(text,uuid,boolean,uuid,uuid,text,text) creator_storage_complete_remove(uuid) ' ||
    'creator_storage_dispatch(text,uuid,uuid,text,uuid,uuid,uuid,text,boolean) ' ||
    'creator_storage_finish_upload(uuid,text) creator_storage_manifest(uuid,uuid,uuid,text,jsonb) ' ||
    'creator_storage_prune(integer) creator_storage_publish_media(uuid,text,integer,integer,integer) ' ||
    'creator_storage_queue_remove(uuid,jsonb,uuid,boolean) ' ||
    'creator_storage_register_upload(uuid,uuid,text,text) creator_storage_security_write() ' ||
    'creator_storage_work_claim(integer) credit_pass_spins(uuid,integer) current_user_active() ' ||
    'delete_campaign(uuid,uuid) delete_wheel(uuid) delete_wheel(uuid,boolean) ' ||
    'edit_pass_grant(uuid,uuid,integer,integer,integer,uuid,boolean,boolean,boolean) ' ||
    'edit_pass_grant(uuid,uuid,uuid,jsonb,uuid) edit_pass_grant(uuid,uuid,uuid,uuid,jsonb,uuid) ' ||
    'ensure_pass_commitment(text) erase_fan_reward_values() fan_take_break(text,timestampwithtimezone) ' ||
    'fence_reward_inventory_write() finalize_reward_spin(jsonb,jsonb) get_bingo_card_state(text) ' ||
    'get_fan_focus_state(text) get_spin_attempt_status(uuid,text,text) ' ||
    'grant_focus_pack(uuid,uuid,uuid,uuid,uuid,uuid,uuid) ' ||
    'grant_focus_pack(uuid,uuid,uuid,uuid,uuid,uuid,uuid,uuid) ' ||
    'grant_pass_spins(uuid,uuid,uuid,uuid,integer,integer,integer,uuid,uuid) ' ||
    'grant_pass_spins(uuid,uuid,uuid,uuid,uuid,integer,integer,integer,uuid,uuid) guard_atomic_fan_economy() ' ||
    'guard_atomic_pass_economy() guard_atomic_spin_insert() guard_delivered_redemption() guard_fan_referrer() ' ||
    'guard_grant_tenant() guard_redemption_tenant() guard_referral_tenant() guard_wishlist_tenant() ' ||
    'handle_new_user() import_fans(jsonb) import_fans_durable(uuid,uuid,text,jsonb,uuid) ' ||
    'import_fans_durable(uuid,uuid,uuid,text,jsonb,uuid) ' ||
    'initialize_reward_crypto_canary(jsonb,text,uuid,uuid) is_admin() issue_creator_actor_context(uuid,text) ' ||
    'my_seat_creators() my_seat_creators(integer) org_account_stats(uuid) org_add_creator(uuid,text) ' ||
    'org_add_member(uuid,text,org_role) org_create(text) org_invite_creator(uuid,text) ' ||
    'org_invite_respond(uuid,boolean) org_invite_revoke(uuid) org_leave(uuid) org_remove_creator(uuid,uuid) ' ||
    'org_remove_member(uuid) org_scope_creator(uuid,uuid,boolean) prepare_spin_attempt(uuid,text,text) ' ||
    'protect_reward_crypto_canary() read_reward_crypto_canary() ' ||
    'reconcile_creator_request(uuid,uuid,uuid,text,boolean,boolean) ' ||
    'reconcile_creator_request(uuid,uuid,uuid,uuid,text,boolean,boolean) ' ||
    'record_app_error(text,text,text,text,text,text,text,integer) record_chase_stock_evidence() ' ||
    'record_fan_ack(text,text,text) record_fan_reward_view(uuid,text) record_fan_reward_views(uuid[],text) ' ||
    'record_reward_view(uuid) record_system_health_check(text,text,jsonb) record_terms_acceptance(uuid,text) ' ||
    'release_app_error_alert(uuid) release_reward_code(uuid) reserve_reward_code(uuid,uuid) ' ||
    'reserve_self_account_deletion(uuid) reset_creator_content(uuid,uuid,uuid) ' ||
    'reward_crypto_inventory_page(text,integer) rollback_claimed_spin(text,uuid) ' ||
    'run_retention_cleanup(integer,integer,integer,integer,integer) run_reward_ledger_invariants(integer) ' ||
    'save_game_wheel(uuid,uuid,jsonb,jsonb,uuid) save_game_wheel(uuid,uuid,uuid,jsonb,jsonb,uuid) ' ||
    'save_game_wheel(uuid,uuid,uuid,jsonb,jsonb,uuid,boolean,timestampwithtimezone) ' ||
    'save_wheel_prizes(uuid,uuid,jsonb) save_wheel_prizes(uuid,uuid,jsonb,timestampwithtimezone) ' ||
    'scrub_fan_reward_values(uuid) scrub_fan_traces() self_exclude_pass(text) set_chat_settings(text,text) ' ||
    'set_creator_note(text,text) set_creator_theme(jsonb) set_display_name(text) ' ||
    'set_fan_chat_mute(text,boolean) set_fan_pass_game(uuid,uuid,uuid,uuid,uuid) ' ||
    'set_leaderboard_enabled(boolean) set_notification_prefs(boolean,boolean,boolean) ' ||
    'set_notifications_seen() set_onboarding_dismissed(boolean) ' ||
    'set_prize_delivery(uuid,uuid,text,text,text,smallint) set_public_profile(text,text,text) ' ||
    'set_pwa_icon_mode(text) set_redemption_state(uuid,uuid,jsonb) sync_code_prize_stock() ' ||
    'sync_fan_spin_aggregate() sync_profile_email() webhooks_cap() wipe_my_spin_attempts() ' ||
    'witness_chase_stock_debit()',
    '_owns_org(uuid) admin_account_stats() admin_reserve_account_deletion(uuid) can_act_for(uuid,text) ' ||
    'claim_spin(text) credit_pass_spins(uuid,integer) current_user_active() handle_new_user() ' ||
    'import_fans(jsonb) is_admin() org_account_stats(uuid) org_add_creator(uuid,text) ' ||
    'org_add_member(uuid,text,org_role) org_create(text) org_invite_creator(uuid,text) org_invite_respond(uuid,boolean) org_invite_revoke(uuid) org_remove_creator(uuid,uuid) ' ||
    'org_remove_member(uuid) org_scope_creator(uuid,uuid,boolean) rollback_claimed_spin(text,uuid) ' ||
    'set_chat_settings(text,text) set_creator_note(text,text) set_display_name(text) ' ||
    'set_leaderboard_enabled(boolean) set_notification_prefs(boolean,boolean,boolean) ' ||
    'set_onboarding_dismissed(boolean) set_public_profile(text,text,text) sync_fan_spin_aggregate()',
    'autopilot_dismissals.creator_id autopilot_dismissals.dedupe_key autopilot_dismissals.snooze_until ' ||
    'autopilot_dismissals.created_at campaign_packs.id campaign_packs.creator_id campaign_packs.campaign_id ' ||
    'campaign_packs.label campaign_packs.spins campaign_packs.amount_cents campaign_packs.bonus_spins ' ||
    'campaign_packs.sort_order campaign_packs.created_at campaigns.id campaigns.creator_id campaigns.name ' ||
    'campaigns.is_active campaigns.created_at campaigns.pinned_wheel_id creator_applications.id ' ||
    'creator_applications.profile_id creator_applications.display_name creator_applications.email ' ||
    'creator_applications.socials creator_applications.audience_size creator_applications.note ' ||
    'creator_applications.status creator_applications.created_at creator_applications.decided_at ' ||
    'creator_reports.id creator_reports.creator_id creator_reports.fan_id creator_reports.token ' ||
    'creator_reports.reason creator_reports.detail creator_reports.status creator_reports.created_at ' ||
    'dm_templates.id dm_templates.creator_id dm_templates.title dm_templates.body dm_templates.created_at ' ||
    'fan_passes.id fan_passes.token fan_passes.creator_id fan_passes.wheel_id fan_passes.fan_id ' ||
    'fan_passes.is_active fan_passes.created_at fan_passes.last_spin_at fan_passes.campaign_id ' ||
    'fan_passes.self_excluded_at fan_passes.spins_remaining fan_passes.spins_granted_total fans.id ' ||
    'fans.creator_id fans.handle fans.display_name fans.notes fans.spins_remaining fans.spins_granted_total ' ||
    'fans.created_at fans.tags fans.pity_counter fans.leaderboard_opt_in fans.referral_code ' ||
    'fans.referred_by_fan_id fans.referral_credited fans.acked_at fans.last_spin_at fans.blocked_at ' ||
    'fans.rl_window_start fans.rl_count grants.id grants.creator_id grants.fan_id grants.campaign_id ' ||
    'grants.spins grants.amount_cents grants.created_at grants.bonus_spins grants.fan_pass_id happy_hours.id ' ||
    'happy_hours.creator_id happy_hours.wheel_id happy_hours.multiplier happy_hours.starts_at ' ||
    'happy_hours.ends_at happy_hours.created_at messages.id messages.creator_id messages.fan_id ' ||
    'messages.sender messages.body messages.read_at messages.created_at org_member_creators.member_id ' ||
    'org_member_creators.creator_id org_members.id org_members.org_id org_members.profile_id org_members.role ' ||
    'org_members.created_at orgs.id orgs.name orgs.owner_id orgs.billing_model orgs.created_at ' ||
    'prize_templates.id prize_templates.creator_id prize_templates.label prize_templates.description ' ||
    'prize_templates.rarity prize_templates.weight prize_templates.color prize_templates.emoji ' ||
    'prize_templates.created_at prizes.id prizes.wheel_id prizes.label prizes.description prizes.rarity ' ||
    'prizes.weight prizes.color prizes.emoji prizes.stock prizes.sort_order prizes.created_at ' ||
    'prizes.image_url prizes.cost_cents profiles.id profiles.email profiles.display_name profiles.role ' ||
    'profiles.is_active profiles.features profiles.created_at profiles.leaderboard_enabled ' ||
    'profiles.chat_intro profiles.chat_outro profiles.approval_status profiles.public_slug profiles.tip_url ' ||
    'profiles.public_tagline profiles.org_id profiles.avatar_url profiles.creator_note ' ||
    'profiles.onboarding_dismissed redemptions.id redemptions.spin_id redemptions.creator_id ' ||
    'redemptions.status redemptions.notes redemptions.fulfilled_at redemptions.created_at redemptions.due_at ' ||
    'referrals.id referrals.creator_id referrals.referrer_fan_id referrals.referred_fan_id ' ||
    'referrals.bonus_spins referrals.credited_at referrals.created_at spins.id spins.fan_pass_id ' ||
    'spins.creator_id spins.wheel_id spins.fan_id spins.prize_id spins.prize_label spins.prize_rarity ' ||
    'spins.created_at spins.campaign_id spins.prize_image_url spins.share_id spins.server_seed ' ||
    'spins.server_seed_hash spins.nonce webhooks.id webhooks.creator_id webhooks.url webhooks.event ' ||
    'webhooks.created_at wheel_templates.id wheel_templates.creator_id wheel_templates.name ' ||
    'wheel_templates.title wheel_templates.subtitle wheel_templates.brand_color wheel_templates.prizes ' ||
    'wheel_templates.created_at wheels.id wheels.creator_id wheels.title wheels.subtitle wheels.brand_color ' ||
    'wheels.is_active wheels.archived_at wheels.created_at wheels.updated_at wheels.active_from ' ||
    'wheels.active_until wheels.label_color wheels.label_size wishlists.id wishlists.creator_id ' ||
    'wishlists.fan_id wishlists.prize_id wishlists.prize_label wishlists.prize_rarity wishlists.created_at')),
checks(ord, name, needs, query, stop) as (values
  (10, 'Fans with a negative spin balance', array['fans.spins_remaining']::text[], 'select count(*) as n from public.fans where spins_remaining < 0',
      'STOP: these rows hold a negative number. The update refuses them or resets them without telling you. Do not go live; send this line to the developer.'),
  (11, 'Fans with a negative lifetime spin total', array['fans.spins_granted_total']::text[], 'select count(*) as n from public.fans where spins_granted_total < 0',
      'STOP: these rows hold a negative number. The update refuses them or resets them without telling you. Do not go live; send this line to the developer.'),
  (12, 'Fans with a negative rate-limit counter', array['fans.rl_count']::text[], 'select count(*) as n from public.fans where rl_count < 0',
      'STOP: these rows hold a negative number. The update refuses them or resets them without telling you. Do not go live; send this line to the developer.'),
  (13, 'Links with a negative spin balance', array['fan_passes.spins_remaining']::text[], 'select count(*) as n from public.fan_passes where spins_remaining < 0',
      'STOP: these rows hold a negative number. The update refuses them or resets them without telling you. Do not go live; send this line to the developer.'),
  (14, 'Links with a negative lifetime spin total', array['fan_passes.spins_granted_total']::text[], 'select count(*) as n from public.fan_passes where spins_granted_total < 0',
      'STOP: these rows hold a negative number. The update refuses them or resets them without telling you. Do not go live; send this line to the developer.'),
  (15, 'Prizes with negative stock', array['prizes.stock']::text[], 'select count(*) as n from public.prizes where stock < 0',
      'STOP: these rows hold a negative number. The update refuses them or resets them without telling you. Do not go live; send this line to the developer.'),
  (16, 'Prizes with a negative cost', array['prizes.cost_cents']::text[], 'select count(*) as n from public.prizes where cost_cents < 0',
      'STOP: these rows hold a negative number. The update refuses them or resets them without telling you. Do not go live; send this line to the developer.'),
  (20, 'Accounts that own more than one agency', array['orgs.owner_id']::text[], 'select count(*) as n from (select owner_id from public.orgs group by owner_id having count(*) > 1) d',
      'STOP: an account owns more than one agency and the update allows one per account. Do not go live; send this line to the developer.'),
  (21, 'Accounts with more than one access request', array['creator_applications.profile_id']::text[], 'select count(*) as n from (select profile_id from public.creator_applications where profile_id is not null group by profile_id having count(*) > 1) d',
      'STOP: an account holds more than one access request and the update allows one per account. Do not go live; send this line to the developer.'),
  (22, 'Safety reports with a status the update does not know', array['creator_reports.status']::text[], 'select count(*) as n from public.creator_reports where status not in (''open'', ''reviewed'', ''actioned'', ''resolved'', ''dismissed'')',
      'STOP: a safety report has a status the update cannot convert. Do not go live; send this line to the developer.'),
  (30, 'Text over the size limit: fans.notes (2000 characters)', array['fans.notes']::text[], 'select count(*) as n from public.fans where not (notes is null or char_length(notes) <= 2000)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (31, 'Fans with more than 50 tags or a tag over 64 characters', array['fans.tags']::text[], 'select count(*) as n from public.fans where coalesce(array_length(tags, 1), 0) > 50 or exists (select 1 from unnest(tags) t where char_length(t) > 64)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (32, 'Text over the size limit: fans.display_name (80 characters)', array['fans.display_name']::text[], 'select count(*) as n from public.fans where not (display_name is null or char_length(display_name) <= 80)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (33, 'Text over the size limit: fans.handle (80 characters)', array['fans.handle']::text[], 'select count(*) as n from public.fans where not (handle is null or char_length(handle) <= 80)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (34, 'Text over the size limit: prizes.label (120 characters)', array['prizes.label']::text[], 'select count(*) as n from public.prizes where not (char_length(label) <= 120)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (35, 'Text over the size limit: prizes.description (1000 characters)', array['prizes.description']::text[], 'select count(*) as n from public.prizes where not (description is null or char_length(description) <= 1000)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (36, 'Text over the size limit: prizes.color (32 characters)', array['prizes.color']::text[], 'select count(*) as n from public.prizes where not (color is null or char_length(color) <= 32)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (37, 'Text over the size limit: prizes.emoji (32 characters)', array['prizes.emoji']::text[], 'select count(*) as n from public.prizes where not (emoji is null or char_length(emoji) <= 32)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (38, 'Text over the size limit: wheels.title (120 characters)', array['wheels.title']::text[], 'select count(*) as n from public.wheels where not (char_length(title) <= 120)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (39, 'Text over the size limit: wheels.subtitle (200 characters)', array['wheels.subtitle']::text[], 'select count(*) as n from public.wheels where not (subtitle is null or char_length(subtitle) <= 200)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (40, 'Text over the size limit: wheel_templates.name (120 characters)', array['wheel_templates.name']::text[], 'select count(*) as n from public.wheel_templates where not (char_length(name) <= 120)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (41, 'Text over the size limit: wheel_templates.title (120 characters)', array['wheel_templates.title']::text[], 'select count(*) as n from public.wheel_templates where not (char_length(title) <= 120)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (42, 'Text over the size limit: wheel_templates.subtitle (200 characters)', array['wheel_templates.subtitle']::text[], 'select count(*) as n from public.wheel_templates where not (subtitle is null or char_length(subtitle) <= 200)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (43, 'Text over the size limit: campaigns.name (120 characters)', array['campaigns.name']::text[], 'select count(*) as n from public.campaigns where not (char_length(name) <= 120)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (44, 'Text over the size limit: orgs.name (120 characters)', array['orgs.name']::text[], 'select count(*) as n from public.orgs where not (char_length(name) <= 120)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (45, 'Text over the size limit: wishlists.prize_label (120 characters)', array['wishlists.prize_label']::text[], 'select count(*) as n from public.wishlists where not (char_length(prize_label) <= 120)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (46, 'Text over the size limit: dm_templates.title (120 characters)', array['dm_templates.title']::text[], 'select count(*) as n from public.dm_templates where not (char_length(title) <= 120)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (47, 'Text over the size limit: dm_templates.body (2000 characters)', array['dm_templates.body']::text[], 'select count(*) as n from public.dm_templates where not (char_length(body) <= 2000)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (48, 'Text over the size limit: prize_templates.label (120 characters)', array['prize_templates.label']::text[], 'select count(*) as n from public.prize_templates where not (char_length(label) <= 120)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (49, 'Text over the size limit: prize_templates.description (1000 characters)', array['prize_templates.description']::text[], 'select count(*) as n from public.prize_templates where not (description is null or char_length(description) <= 1000)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (50, 'Text over the size limit: campaign_packs.label (120 characters)', array['campaign_packs.label']::text[], 'select count(*) as n from public.campaign_packs where not (char_length(label) <= 120)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (51, 'Text over the size limit: profiles.chat_intro (2000 characters)', array['profiles.chat_intro']::text[], 'select count(*) as n from public.profiles where not (chat_intro is null or char_length(chat_intro) <= 2000)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (52, 'Text over the size limit: profiles.chat_outro (2000 characters)', array['profiles.chat_outro']::text[], 'select count(*) as n from public.profiles where not (chat_outro is null or char_length(chat_outro) <= 2000)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (53, 'Text over the size limit: profiles.creator_note (2000 characters)', array['profiles.creator_note']::text[], 'select count(*) as n from public.profiles where not (creator_note is null or char_length(creator_note) <= 2000)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (54, 'Text over the size limit: creator_applications.display_name (120 characters)', array['creator_applications.display_name']::text[], 'select count(*) as n from public.creator_applications where not (display_name is null or char_length(display_name) <= 120)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (55, 'Text over the size limit: creator_applications.socials (600 characters)', array['creator_applications.socials']::text[], 'select count(*) as n from public.creator_applications where not (socials is null or char_length(socials) <= 600)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (56, 'Text over the size limit: creator_applications.audience_size (120 characters)', array['creator_applications.audience_size']::text[], 'select count(*) as n from public.creator_applications where not (audience_size is null or char_length(audience_size) <= 120)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (57, 'Text over the size limit: creator_applications.note (1000 characters)', array['creator_applications.note']::text[], 'select count(*) as n from public.creator_applications where not (note is null or char_length(note) <= 1000)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (58, 'Text over the size limit: creator_applications.email (320 characters)', array['creator_applications.email']::text[], 'select count(*) as n from public.creator_applications where not (email is null or char_length(email) <= 320)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (59, 'Text over the size limit: creator_applications.decision_reason (500 characters)', array['creator_applications.decision_reason']::text[], 'select count(*) as n from public.creator_applications where not (decision_reason is null or char_length(decision_reason) <= 500)',
      'STOP: these rows are longer than the new size limit. The update would go through but leave this limit switched off. Shorten them, or send this line to the developer, before go-live.'),
  (70, 'Tables without row-level security or without a policy', array[]::text[], 'select count(*) as n from pg_class c where c.relnamespace = ''public''::regnamespace and c.relkind in (''r'', ''p'') and (not c.relrowsecurity or not exists (select 1 from pg_policy p where p.polrelid = c.oid))',
      'STOP: a table in the public schema has no row-level security or no policy, and the update refuses to finish. Do not go live; send this line to the developer.'),
  (71, 'Policies that let every caller through (USING true)', array[]::text[], 'select count(*) as n from pg_policy p join pg_class c on c.oid = p.polrelid where c.relnamespace = ''public''::regnamespace and (pg_get_expr(p.polqual, p.polrelid) = ''true'' or pg_get_expr(p.polwithcheck, p.polrelid) = ''true'')',
      'STOP: a policy in the public schema lets every caller through, and the update refuses to finish. Do not go live; send this line to the developer.'),
  (72, 'Tables or functions that belong to another database role', array[]::text[], 'select (select count(*) from pg_class c where c.relnamespace = ''public''::regnamespace and c.relkind in (''r'', ''p'') and not pg_has_role(c.relowner, ''USAGE'') and not exists (select 1 from pg_depend d where d.classid = ''pg_class''::regclass and d.objid = c.oid and d.deptype = ''e'')) + (select count(*) from pg_proc f where f.pronamespace = ''public''::regnamespace and not pg_has_role(f.proowner, ''USAGE'') and not exists (select 1 from pg_depend d where d.classid = ''pg_proc''::regclass and d.objid = f.oid and d.deptype = ''e'')) as n',
      'STOP: something in the public schema belongs to a different database role than the one running this check, so the update cannot change it. Do not go live; send this line to the developer.'),
  (73, 'Table rights given to PUBLIC', array[]::text[], 'select count(*) as n from information_schema.table_privileges where table_schema = ''public'' and grantee = ''PUBLIC''',
      'STOP: a table in the public schema grants rights to every database role (PUBLIC); the update''s final check may refuse it. Do not go live; send this line to the developer.'),
  (74, 'Owner-rights functions this release does not know', array[]::text[], 'select count(*) as n from pg_proc f where f.pronamespace = ''public''::regnamespace and f.prosecdef and not exists (select 1 from pg_depend d where d.classid = ''pg_proc''::regclass and d.objid = f.oid and d.deptype = ''e'') and f.proname || ''('' || replace(replace(oidvectortypes(f.proargtypes), ''public.'', ''''), '' '', '''') || '')'' <> all (string_to_array((select funcs from known), '' ''))',
      'STOP: a function that runs with owner rights is not part of this release, and the update''s final check may refuse it. Do not go live; send this line to the developer.'),
  (75, 'Columns the update relies on that are missing', array[]::text[], 'select count(*) as n from unnest(string_to_array((select cols from known), '' '')) need where not exists (select 1 from pg_attribute a where a.attrelid = to_regclass(''public.'' || split_part(need, ''.'', 1)) and a.attname = split_part(need, ''.'', 2) and a.attnum > 0 and not a.attisdropped)',
      'STOP: this database is missing a column that an earlier update should have created, so the update would stop halfway. Do not go live; send this line to the developer.'),
  (76, 'Functions the update relies on that are missing', array[]::text[], 'select count(*) as n from unnest(string_to_array((select needed from known), '' '')) need where not exists (select 1 from pg_proc f where f.pronamespace = ''public''::regnamespace and f.proname || ''('' || replace(replace(oidvectortypes(f.proargtypes), ''public.'', ''''), '' '', '''') || '')'' = need) and not (split_part(need, ''('', 1) in (''claim_spin'', ''rollback_claimed_spin'', ''credit_pass_spins'', ''import_fans'') and exists (select 1 from pg_attribute a where a.attrelid = to_regclass(''public.creator_applications'') and a.attname = ''decision_reason'')) and not (need like ''org_invite_%'' and to_regclass(''public.fan_checkins'') is null)',
      'STOP: this database is missing a function that an earlier update should have created, so the update would stop halfway. Do not go live; send this line to the developer.'),
  (77, 'Columns the update should already have put back', array[]::text[], 'select count(*) as n from (values (''org_invites'', ''id'', ''fan_checkins''), (''org_invites'', ''org_id'', ''fan_checkins''), (''org_invites'', ''email'', ''fan_checkins''), (''org_invites'', ''status'', ''fan_checkins''), (''org_invites'', ''created_at'', ''fan_checkins''), (''profiles'', ''notify_new_spin'', ''fan_checkins''), (''profiles'', ''notify_low_balance'', ''fan_checkins''), (''profiles'', ''notify_messages'', ''fan_checkins''), (''spins'', ''client_seed'', ''fan_checkins''), (''fan_passes'', ''next_server_seed'', ''focus_creator_config''), (''fan_passes'', ''next_server_seed_hash'', ''focus_creator_config'')) need(tbl, col, marker) where (to_regclass(''public.'' || need.marker) is not null or (need.tbl = ''org_invites'' and to_regclass(''public.org_invites'') is not null)) and not exists (select 1 from pg_attribute a where a.attrelid = to_regclass(''public.'' || need.tbl) and a.attname = need.col and a.attnum > 0 and not a.attisdropped)',
      'STOP: this database is missing a column that the update can no longer put back. Do not go live; send this line to the developer.'),
  (78, 'Happy hours above 5x (the update lowers them to 5x)', array['happy_hours.multiplier']::text[], 'select count(*) as n from public.happy_hours where multiplier > 5',
      'STOP: the update would lower these happy hours to 5x. Do not go live before the owner has agreed; send this line to the developer.'),
  (79, 'Webhooks for an event the update does not know', array['webhooks.event']::text[], 'select count(*) as n from public.webhooks where event not in (''prize_pending'', ''prize_delivered'', ''all'')',
      'STOP: the update would switch these webhooks to "prize pending". Do not go live before the owner has agreed; send this line to the developer.')
),
ran as (
  select c.ord, c.name, c.stop,
         case when exists (
                select 1 from unnest(c.needs) need
                 where not exists (
                   select 1 from pg_attribute a
                    where a.attrelid = to_regclass('public.' || split_part(need, '.', 1))
                      and a.attname = split_part(need, '.', 2) and a.attnum > 0 and not a.attisdropped))
              then null
              else substring(query_to_xml(replace(replace(replace(c.query, '(select funcs from known)', quote_literal((select funcs from known))), '(select needed from known)', quote_literal((select needed from known))), '(select cols from known)', quote_literal((select cols from known))), false, true, '')::text from '<n>(-?[0-9]+)</n>')::bigint
         end as n
    from checks c
)
select name as "check", coalesce(n, 0) as rows_found,
       case when n is null then 'ok (not in this database yet)' when n = 0 then 'ok' else stop end as verdict
  from ran
 order by ord;
