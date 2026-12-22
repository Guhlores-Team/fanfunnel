import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// 0074 (the agency owner's seat) and the go-live rules that no later edit may
// undo. The live half is scripts/db/liveUpgradeProbe.mjs (drift check).
const ROOT = join(import.meta.dirname, "../../..");
const read = (path: string) => readFileSync(join(ROOT, path), "utf8");
const migration = read("supabase/migrations/0074_owner_seat_role.sql");
let passed = 0;
const check = (label: string, value: unknown) => { assert.ok(value, label); passed++; };

for (const name of ["schema.sql", "migrations_combined.sql"]) {
  const snapshot = read(`supabase/${name}`);
  check(`${name} carries the whole 0074 text`, snapshot.includes(migration.trimEnd()));
}
const own = migration.slice(migration.indexOf("if lower(coalesce(v_owner.email"), migration.indexOf("if p_role = 'owner'"));
check("the owner's own seat refuses a narrower role before it is written", own.indexOf("if p_role <> 'owner' then return 'invalid_role'") > 0
  && own.indexOf("if p_role <> 'owner'") < own.indexOf("insert into public.org_members"));
check("narrower and missing owner seats are repaired", /select o\.id, o\.owner_id, 'owner'::public\.org_role from public\.orgs o\s+on conflict \(org_id, profile_id\) do update set role = excluded\.role/.test(migration));
check("sessions cannot delete a seat directly", migration.includes("revoke delete on public.org_members from anon, authenticated;"));
check("org_add_member stays closed to anon", migration.includes("revoke execute on function public.org_add_member(uuid, text, public.org_role) from public, anon;"));

// A fan's next seed is never added outside the migration that hides it.
const m42 = read("supabase/migrations/0042_reconcile_drift.sql");
const m59 = read("supabase/migrations/0059_focus_attempt_ledger.sql");
check("0042 does not add the seed columns", !/add column[^;]*next_server_seed/i.test(m42));
check("0059 adds the seed columns before it narrows the grants", m59.indexOf("add column if not exists next_server_seed text") > 0
  && m59.indexOf("add column if not exists next_server_seed text") < m59.search(/revoke select on (table )?public\.fan_passes|revoke [^;]*on (table )?public\.fan_passes/i));

// The owner's order: pause, update, promote, resume, copy creators.
const guide = read("docs/handoff/GO_LIVE_SIMPLE.md");
const day = guide.slice(guide.indexOf("## Part 11"));
const order = ["pause-play.sql", "check-play.sql", "Press **Merge**", "**Approve** the database update", "→ **Promote** →", "resume-play.sql", "Copy the chosen test creators"].map((s) => day.indexOf(s));
check(`the go-live steps stay in order (${order.join(",")})`, order.every((at, i) => at > 0 && (i === 0 || at > order[i - 1])));
console.log(`0074 owner seat and go-live order: ${passed} checks passed`);
