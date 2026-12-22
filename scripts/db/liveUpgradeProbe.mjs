// @ts-check
// Rehearses the go-live database update on a database shaped like LIVE that
// holds rows. Run by schema-drift-check.mjs, which hands over a build at 0038
// with LIVE's drift applied; the database is left fully migrated, with the
// legacy rows in it, for the caller's catalog comparison and other probes.
//   * the pre-check says ok, except for the two settings the update changes;
//   * scripts/golive/pause-play.sql stops the OLD site's play without touching a
//     credit, lets a play that had already started finish or refund (which
//     check-play.sql proves) and a grant be made or taken back, and holds
//     through every migration (0049 grants claim_spin again halfway);
//   * no migration leaves a fan's next seed readable by a signed-in role;
//   * every value of every 0038 column survives, except the listed changes;
//   * an agency owner in a narrower seat gets the owner seat (0074);
//   * play stays paused on the new version until scripts/golive/resume-play.sql,
//     then a legacy fan's play commits once; calling the go-live off instead
//     puts the 0038 catalog back exactly.
import { join } from "node:path";
import { playFixtures } from "./lockOrderProbe.mjs";

const ROOT = join(import.meta.dirname, "../..");
const file = (name) => join(ROOT, "scripts/golive", name);
const id = (n) => `38000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const [ADMIN, OWNER, CREATOR, SOLO] = [1, 2, 3, 4].map(id);
const [WHEEL, FAN, PASS, FAN2, PASS2, PRIZE, STOCKED] = [11, 21, 22, 23, 24, 31, 32].map(id);
const TOKEN = "legacy-link-1";

/** Rows as the old site wrote them, 0038 columns only. */
const LEGACY_ROWS = `
insert into auth.users (id, email, email_confirmed_at) values
  ('${ADMIN}', 'admin-0038@example.test', now()), ('${OWNER}', 'owner-0038@example.test', now()),
  ('${CREATOR}', 'creator-0038@example.test', now()), ('${SOLO}', 'solo-0038@example.test', now());
update public.profiles set approval_status = 'approved', is_active = true where id in ('${ADMIN}', '${OWNER}', '${CREATOR}', '${SOLO}');
update public.profiles set role = 'admin' where id = '${ADMIN}';
insert into public.orgs (id, name, owner_id) values ('${id(41)}', 'Legacy agency', '${OWNER}');
update public.profiles set org_id = '${id(41)}', chat_intro = 'Hi!', leaderboard_enabled = true, display_name = 'Legacy creator' where id = '${CREATOR}';
insert into public.org_members (id, org_id, profile_id, role) values ('${id(42)}', '${id(41)}', '${OWNER}', 'analyst'), ('${id(43)}', '${id(41)}', '${SOLO}', 'chatter');
insert into public.org_member_creators (member_id, creator_id) values ('${id(43)}', '${CREATOR}');
insert into public.wheels (id, creator_id, title, subtitle, brand_color) values ('${WHEEL}', '${CREATOR}', 'Legacy wheel', 'Spin', '#ff0088');
insert into public.prizes (id, wheel_id, label, rarity, weight, stock, cost_cents, sort_order) values
  ('${PRIZE}', '${WHEEL}', 'Shoutout', 'common', 80, null, null, 0), ('${STOCKED}', '${WHEEL}', 'Signed photo', 'legendary', 5, 3, 1500, 1);
insert into public.campaigns (id, creator_id, name) values ('${id(51)}', '${CREATOR}', 'Summer');
insert into public.campaign_packs (id, creator_id, campaign_id, label, spins, amount_cents) values ('${id(52)}', '${CREATOR}', '${id(51)}', 'Ten', 10, 2000);
insert into public.fans (id, creator_id, handle, display_name, notes, tags, acked_at, pity_counter) values
  ('${FAN}', '${CREATOR}', '@legacy', 'Legacy fan', 'pays on Fridays', array['vip'], now(), 4), ('${FAN2}', '${CREATOR}', '@second', null, null, '{}', null, 0);
insert into public.fan_passes (id, token, creator_id, wheel_id, fan_id, campaign_id, spins_remaining, spins_granted_total) values
  ('${PASS}', '${TOKEN}', '${CREATOR}', '${WHEEL}', '${FAN}', '${id(51)}', 7, 10), ('${PASS2}', 'legacy-link-2', '${CREATOR}', '${WHEEL}', '${FAN2}', null, 2, 2);
insert into public.grants (id, creator_id, fan_id, campaign_id, spins, amount_cents, fan_pass_id) values ('${id(61)}', '${CREATOR}', '${FAN}', '${id(51)}', 10, 2000, '${PASS}');
insert into public.spins (id, fan_pass_id, creator_id, wheel_id, fan_id, prize_id, prize_label, prize_rarity, campaign_id, server_seed, server_seed_hash, nonce) values
  ('${id(71)}', '${PASS}', '${CREATOR}', '${WHEEL}', '${FAN}', '${PRIZE}', 'Shoutout', 'common', '${id(51)}', repeat('a', 64), repeat('b', 64), 0),
  ('${id(72)}', '${PASS}', '${CREATOR}', '${WHEEL}', '${FAN}', '${STOCKED}', 'Signed photo', 'legendary', null, null, null, null);
insert into public.redemptions (id, spin_id, creator_id, status, notes) values
  ('${id(81)}', '${id(71)}', '${CREATOR}', 'fulfilled', 'sent'), ('${id(82)}', '${id(72)}', '${CREATOR}', 'pending', null);
insert into public.messages (creator_id, fan_id, sender, body) values ('${CREATOR}', '${FAN}', 'fan', 'hello');
insert into public.wishlists (creator_id, fan_id, prize_id, prize_label) values ('${CREATOR}', '${FAN}', '${STOCKED}', 'Signed photo');
insert into public.referrals (creator_id, referrer_fan_id, referred_fan_id) values ('${CREATOR}', '${FAN}', '${FAN2}');
insert into public.happy_hours (creator_id, wheel_id, multiplier, starts_at, ends_at) values ('${CREATOR}', '${WHEEL}', 8, now() - interval '2 days', now() - interval '1 day');
insert into public.webhooks (creator_id, url, event) values ('${CREATOR}', 'https://example.test/hook', 'spin.won');
insert into public.creator_reports (creator_id, fan_id, reason, status) values ('${CREATOR}', '${FAN}', 'spam', 'actioned');
`;

/**
 * The only 0038 values the update may change: table.column, old -> new.
 * 0064 renames a report status; 0071 hides a display name that is the account's
 * e-mail address (the old sign-up default).
 */
const CHANGED = [
  'creator_reports.status "actioned" -> "resolved"',
  'happy_hours.multiplier 8 -> 5',
  'org_members has a new row',
  'org_members.role "analyst" -> "owner"',
  'profiles.display_name "admin-0038@example.test" -> null',
  'profiles.display_name "owner-0038@example.test" -> null',
  'profiles.display_name "solo-0038@example.test" -> null',
  'webhooks.event "spin.won" -> "prize_pending"',
];

/**
 * @param {{
 *   db: string, migrations: string[],
 *   psql: (db: string, extra: string[], opts?: { allowFail?: boolean }) => import("node:child_process").SpawnSyncReturns<string>,
 *   psqlAsync: (db: string, sql: string) => Promise<{ status: number | null, stdout: string, stderr: string }>,
 *   catalog: (db: string) => Set<string>,
 * }} opts
 * @returns {Promise<{ bad: string[], checks: number }>}
 */
export async function probeLiveUpgrade({ db, migrations, psql, psqlAsync, catalog }) {
  /** @type {string[]} */
  const bad = [];
  let checks = 0;
  const check = (/** @type {unknown} */ ok, /** @type {string} */ label) => { checks++; if (!ok) bad.push(label); };
  const run = (/** @type {string[]} */ args, on = db) => { const r = psql(on, args, { allowFail: true }); return { ok: r.status === 0, out: (r.stdout || "").trim(), err: (r.stderr || "").split("\n").find((l) => /ERROR/.test(l)) ?? "" }; };
  const must = (/** @type {string} */ q, on = db) => { const r = run(["-c", q], on); if (!r.ok) throw new Error(`${q.trim().slice(0, 80)}: ${r.err}`); return r.out; };
  const script = (/** @type {string} */ name, on = db) => run(["-f", file(name)], on);
  const asService = (/** @type {string} */ q, on = db) => run(["-c", `begin; set local role service_role; ${q}; commit;`], on);
  const balance = (on = db) => must(`select string_agg(spins_remaining || '/' || spins_granted_total, ',' order by token) from public.fan_passes where creator_id = '${CREATOR}'`, on);
  const seedReadable = () => must(`select coalesce((select has_column_privilege('authenticated', a.attrelid, a.attnum, 'SELECT') from pg_attribute a where a.attrelid = 'public.fan_passes'::regclass and a.attname = 'next_server_seed' and not a.attisdropped), false)`) === "t";

  must(LEGACY_ROWS);
  // Every row of every table, restricted to its 0038 columns, keyed by table and primary key.
  const tables = must(`select c.relname || ':' || string_agg(a.attname, ',' order by a.attnum) || ':' || (select string_agg(k.attname, ',') from pg_index i join pg_attribute k on k.attrelid = c.oid and k.attnum = any(i.indkey) where i.indrelid = c.oid and i.indisprimary)
    from pg_class c join pg_attribute a on a.attrelid = c.oid where c.relnamespace = 'public'::regnamespace and c.relkind = 'r' and a.attnum > 0 and not a.attisdropped group by c.oid, c.relname`)
    .split("\n").map((l) => l.split(":"));
  /** @returns {Map<string, Record<string, unknown>>} */
  const snapshot = () => new Map(tables.flatMap(([table, cols, key]) => must(`select to_jsonb(t) from (select ${cols} from public.${table}) t`).split("\n").filter(Boolean).map((line) => {
    const row = JSON.parse(line);
    return /** @type {[string, Record<string, unknown>]} */ ([`${table}/${key.split(",").map((k) => row[k]).join("/")}`, row]);
  })));

  // ---- the pre-check on LIVE's own shape --------------------------------------
  const pre = run(["-c", "set default_transaction_read_only = on;", "-f", file("live-precheck.sql")]);
  const stops = pre.out.split("\n").filter((l) => /\|STOP/.test(l)).map((l) => l.split("|").slice(0, 2).join("="));
  check(pre.ok && JSON.stringify(stops) === JSON.stringify(["Happy hours above 5x (the update lowers them to 5x)=1", "Webhooks for an event the update does not know=1"]), `the pre-check names exactly the two settings the update changes (${stops.join("; ") || pre.err})`);

  // ---- pause play on the old version ------------------------------------------
  // Two plays are cut by the pause: one will be recorded, the other refunded.
  // The legacy balances (3 of 10 spent, 2 plays recorded) are settled first.
  must(`insert into public.spins (id, fan_pass_id, creator_id, wheel_id, fan_id, prize_label) values ('${id(74)}', '${PASS}', '${CREATOR}', '${WHEEL}', '${FAN}', 'Shoutout')`);
  const accounted = () => script("check-play.sql").out.split("\n").map((l) => l.split("|")[1]?.slice(0, 4)).join(",");
  check(accounted() === "STOP,ok", `check-play.sql stops while play is not paused (${accounted()})`);
  const started = asService(`select public.claim_spin('${TOKEN}')`), second = asService(`select public.claim_spin('${TOKEN}')`);
  check(started.ok && second.ok && balance() === "5/10,2/2", `two plays start on the old version (${balance()} ${started.err}${second.err})`);
  const off = `${db}_off`;
  must(`drop database if exists ${off}`, "postgres"); must(`create database ${off} template ${db}`, "postgres");
  const before38 = catalog(off);
  const paused = script("pause-play.sql");
  check(paused.ok && paused.out === "play is paused", `pause-play.sql runs (${paused.out} ${paused.err})`);
  const refused = asService(`select public.claim_spin('${TOKEN}')`);
  check(!refused.ok && /play is paused for the release/.test(refused.err) && balance() === "5/10,2/2", `paused: the old site cannot spend a spin and no credit moves (${balance()} ${refused.err})`);
  const finished = asService(`insert into public.spins (id, fan_pass_id, creator_id, wheel_id, fan_id, prize_label) values ('${id(73)}', '${PASS}', '${CREATOR}', '${WHEEL}', '${FAN}', 'Shoutout')`);
  check(finished.ok, `paused: a play that had started can still be recorded (${finished.err})`);
  check(accounted() === "ok,STOP", `check-play.sql finds the other play's credit, taken but not settled (${accounted()})`);
  const refunded = asService(`select public.rollback_claimed_spin('${TOKEN}', null)`);
  check(refunded.ok && balance() === "6/10,2/2", `paused: a play that had started can still be refunded (${balance()} ${refunded.err})`);
  check(accounted() === "ok,ok", `check-play.sql says ok once every play is settled (${accounted()})`);
  // The old top-up writes both totals, then puts both back if the grant row fails.
  const topUp = asService(`update public.fan_passes set spins_remaining = 11, spins_granted_total = 15 where id = '${PASS}'`);
  const undone = asService(`update public.fan_passes set spins_remaining = 6, spins_granted_total = 10 where id = '${PASS}'`);
  check(topUp.ok && undone.ok && balance() === "6/10,2/2", `paused: a top-up works and can be taken back (${balance()} ${topUp.err}${undone.err})`);
  // Calling it off.
  check(script("pause-play.sql", off).ok && script("resume-play.sql", off).out === "play is on" && script("resume-play.sql", off).ok, "off: pausing, resuming and resuming twice run");
  const back = catalog(off);
  check(back.size === before38.size && [...back].every((l) => before38.has(l)), "off: the 0038 catalog is back exactly");
  check(asService(`select public.claim_spin('${TOKEN}')`, off).ok && balance(off) === "4/10,2/2", `off: the old site plays again (${balance(off)})`);
  must(`drop database ${off}`, "postgres");

  // ---- the update -------------------------------------------------------------
  // An owner whose seat was deleted, and the deletion itself, which 0074 closes.
  must(`insert into auth.users (id, email, email_confirmed_at) values ('${id(5)}', 'seatless-0038@example.test', now()); update public.profiles set approval_status = 'approved', is_active = true, display_name = 'Seatless' where id = '${id(5)}'; insert into public.orgs (id, name, owner_id) values ('${id(44)}', 'Seatless agency', '${id(5)}');`);
  const before = snapshot();
  let applied = 0;
  for (const m of migrations) {
    // 0073 seats every owner; a seat deleted after it is 0074's to repair.
    if (m.startsWith("0074_")) must(`delete from public.org_members where org_id = '${id(44)}'`);
    const r = run(["--single-transaction", "-f", join(ROOT, "supabase/migrations", m)]);
    if (!r.ok) { check(false, `${m} applies over LIVE's drift and rows (${r.err})`); return { bad, checks }; }
    if (seedReadable()) check(false, `${m} leaves a fan's next seed readable by a signed-in creator`);
    // Refused by the pause, then by 0059 (revoked), then because 0073 drops it.
    const now = asService(`select public.claim_spin('${TOKEN}')`), level = Number(m.slice(0, 4));
    const why = level < 59 ? /play is paused for the release/ : level < 73 ? /permission denied for function claim_spin/ : /function public\.claim_spin\(unknown\) does not exist/;
    if (now.ok || !why.test(now.err) || balance() !== "6/10,2/2") check(false, `${m}: the old site is not refused as expected while play is paused (${balance()} ${now.err})`);
    applied++;
  }
  check(applied === migrations.length && applied > 30, `the old site stays refused after each of the ${applied} migrations`);
  const after = snapshot();
  /** @type {string[]} */
  const changes = [];
  for (const [key, row] of before) {
    const now = after.get(key);
    if (!now) { changes.push(`${key} is gone`); continue; }
    for (const col of Object.keys(row)) if (JSON.stringify(row[col]) !== JSON.stringify(now[col])) changes.push(`${key.split("/")[0]}.${col} ${JSON.stringify(row[col])} -> ${JSON.stringify(now[col])}`);
  }
  for (const key of after.keys()) if (!before.has(key)) changes.push(`${key.split("/")[0]} has a new row`);
  check(before.size > 25 && JSON.stringify([...changes].sort()) === JSON.stringify(CHANGED), `every legacy value survives except the listed ones (${before.size} rows; ${[...changes].sort().join("; ")})`);
  const seats = must("select count(*) filter (where m.role = 'owner') || '/' || count(*) from public.orgs o left join public.org_members m on m.org_id = o.id and m.profile_id = o.owner_id");
  const unseat = run(["-c", `begin; set local role authenticated; select set_config('request.jwt.claims', '{"sub":"${OWNER}","aal":"aal2"}', true), set_config('request.jwt.claim.sub', '${OWNER}', true); delete from public.org_members where org_id = '${id(41)}' and profile_id = '${OWNER}'; commit;`]);
  check(seats === "2/2" && !unseat.ok && /permission denied for table org_members/.test(unseat.err), `every agency owner holds the owner seat and cannot delete it (${seats} ${unseat.err})`);
  const acts = must(`begin; set local role authenticated; select set_config('request.jwt.claims', '{"sub":"${OWNER}","aal":"aal2"}', true), set_config('request.jwt.claim.sub', '${OWNER}', true); select 'manage=' || public.can_act_for('${CREATOR}', 'manage'); select 'narrow=' || public.org_add_member('${id(41)}', 'owner-0038@example.test', 'analyst'); rollback;`);
  check(/^manage=true$/m.test(acts) && /^narrow=invalid_role$/m.test(acts), `the legacy agency owner manages the agency's creators and cannot narrow the own seat (${acts.replaceAll("\n", " ")})`);

  // ---- the new version --------------------------------------------------------
  const { prep, commitSql } = playFixtures(db, psqlAsync);
  must(`update public.fans set acked_at = now(), acked_terms_version = '2026-11-11' where id = '${FAN}'`);
  const who = { fan: FAN, pass: PASS, token: TOKEN, creator: CREATOR };
  const attempt = await prep(who);
  const held = await psqlAsync(db, commitSql(who, attempt));
  check(/play is paused for the release/.test(held.stderr || "") && balance() === "6/10,2/2", `the new version cannot spend a spin while paused (${balance()} ${(held.stderr || held.stdout || "").trim().slice(0, 160)})`);
  check(script("resume-play.sql").out === "play is on", "resume-play.sql runs on the new version");
  const played = await psqlAsync(db, commitSql(who, attempt));
  check(/"spin"/.test(played.stdout || "") && balance() === "5/10,2/2", `after resuming, the same play commits once (${balance()} ${(played.stderr || played.stdout || "").trim().slice(0, 160)})`);
  return { bad, checks };
}
