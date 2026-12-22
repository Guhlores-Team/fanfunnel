# Future go-live checklist

This runbook prepares a possible future release to `main`, Vercel Production and
LIVE Supabase `ttlogfmogcccwiraaoae`. **Current takeover authorization is TEST
only.** Nothing here authorizes an agent to push/merge `main`, write LIVE, send
email, purchase a plan, copy data or retire deployments. Give the nontechnical
owner only the next applicable step with its full clickable link.

**Who does each line:**

- **OWNER**: performs an account action, decision or separately authorized LIVE operation.
- **AGENT**: the coding agent prepares/reviews source and evidence on the branch, local environment or TEST; it does not operate LIVE.
- **OWNER + AGENT**: the agent prepares a concrete plan; the owner reviews it and performs or explicitly authorizes its defined action.

Follow this in order. An unchecked item is not a pass. Record the exact release
SHA, target, date, result and redacted evidence. Never paste passwords, API keys,
reward values, fan links, exports or authenticator codes into chat or logs.

References: [binding rules](../AGENTS.md), [current handoff](handoff/HANDOFF.md),
[TEST owner steps](handoff/OWNER_STEPS.md), [environment identities](ENVIRONMENTS.md),
[deployment settings](../DEPLOY.md), [controlled Preview release](PREVIEW_DEPLOY.md),
[manual checklist](../e2e/MANUAL-CHECKLIST.md) and [security audit brief](handoff/SEC_AUDIT_BRIEF.md).

## 1. Finish and accept the complete TEST release

- [ ] **AGENT**: Complete the owner's full pre-alpha scope and small fixes from the handoff, in migration order. This includes privacy0054, legal0055, push0056, instant delivery0057, theming0058, Focus0059, Scratch0060, personal Bingo0061, account security0062 and operational integrity0063. Include any subsequently reviewed migrations; this list is scope, not a claim that they are applied anywhere.
- [ ] **AGENT**: After each integration, complete both full verification rounds specified in the handoff: install, lint, types, unit/security tests, debug build, PostgreSQL16 drift, all e2e/scripts.mjs syntax checks, and e2e then accessibility on the same fresh server. Preserve failures and skips honestly.
- [ ] **AGENT**: Confirm exact-SHA CI jobs `verify`, `schema-drift`, migration `test`, `supabase` and `login-ui` all completed successfully, with actual TEST migration history, generated-type comparison and non-skipped runtime/login tests. Deploy that exact source to Preview only after TEST is ready; verify actual hosted clicks.
- [ ] **AGENT**: Complete two fresh independent security audits plus privacy-promise and outside-attacker passes per the audit brief; verify/fix confirmed Critical and High findings and record remaining limits in the final report. Earlier feature reviews are not substitutes.
- [ ] **OWNER + AGENT**: Complete the TEST manual checklist on real phones as creator and fan, including age/Terms consent, breaks, export/deletion, instant rewards using dummy values, theming, Focus, Scratch, Bingo and account recovery. Record revision/device/result. Review measured themed Preview LCP and the actual hosted feature-smoke cleanup result.
- [ ] **OWNER**: Review [TEST Terms](https://fanfunnel-git-dashboard-redesign-easy-simple-sites.vercel.app/terms), [TEST Privacy](https://fanfunnel-git-dashboard-redesign-easy-simple-sites.vercel.app/privacy), responsible-play copy and [legal questions](LEGAL_NOTES.md). The legal pages and in-house error monitoring have been implemented; owner/legal acceptance and actual alert receipt are separate checks.
- [ ] **OWNER + AGENT**: Review the saved product defaults in [PROPOSALS](handoff/PROPOSALS.md), including price/cost warnings, opt-in Boostable prizes and lock-screen privacy. Keep the chosen recommended defaults behind their named constants; do not restart settled decisions. Hosted Chase stays OFF until documented Focus soak and a separately approved one-creator TEST pilot pass.
- [ ] **OWNER**: Explicitly confirm acceptance of the exact tested Preview revision. This is necessary for a future release; it is not permission for an agent to merge or write LIVE.

## 2. Confirm provider security and GitHub protections

- [ ] **OWNER**: Verify provider two-factor and recovery for everyone with access, using [GitHub security](https://github.com/settings/security), [Vercel account](https://vercel.com/account), [Supabase account security](https://supabase.com/dashboard/account/security) and the owning email account. Save recovery codes privately; do not share logins/factors.
- [ ] **OWNER**: Review [branch rules](https://github.com/Guhlores-Team/fanfunnel/settings/branches) for `main`: require a PR, the exact required green jobs and an approval. Record any plan limitation rather than assuming protection is enabled.
- [ ] **OWNER**: In [GitHub environments](https://github.com/Guhlores-Team/fanfunnel/settings/environments), require your review for `production` database operations. On its own this does not delay Vercel's deployment; the section 5 Deployment Check on `db-migrations-production` does.
- [ ] **OWNER**: Review [repository security](https://github.com/Guhlores-Team/fanfunnel/settings/security_analysis): secret scanning, push protection and dependency alerts where supported. Dependabot configuration alone does not prove these settings are enabled.
- [ ] **OWNER + AGENT**: Confirm required Actions secret names and target identity without exposing values: migration access token, TEST/PROD project refs and database passwords, plus TEST URL/anon/service credentials for real tests. A working Git connection does not prove permission to manage [Actions secrets](https://github.com/Guhlores-Team/fanfunnel/settings/secrets/actions).

### Supply-chain settings (batch-6 audit)

The repository is **public** and every branch an agent pushes runs CI with its secrets, so the
code side (SHA-pinned actions, `contents: read` tokens, no secret interpolated into shell, no
account token in the PR migration job once the TEST URL below exists, `VERCEL_TOKEN` only in
preflight steps, no Vercel build for `dependabot/**`, `npm ci` on Vercel, robots/noindex on
Previews) is already on the branch and pinned by `scripts/test/workflow-supply-chain.test.mjs`.
These account settings finish it. Do them in this order; none of them needs a code change.

- [ ] **OWNER** (SUP-1, first): in [Supabase TEST → Connect](https://supabase.com/dashboard/project/snmcrmhgevfqggxdiomu?showConnect=true)
      copy the **Session pooler** connection string (port **5432**, user `postgres.snmcrmhgevfqggxdiomu`),
      put the TEST database password into it, and save it as secret **`SUPABASE_TEST_DB_URL`** of the
      **`test`** environment in [GitHub environments](https://github.com/Guhlores-Team/fanfunnel/settings/environments).
      A password with `@`, `:`, `/` or `#` must be percent-encoded. The next PR run's
      `Choose TEST credentials` step must then print `TEST database URL points at snmcrmhgevfqggxdiomu.`
      and no "Supabase account token used by a PR job" warning. Also add **`SUPABASE_TEST_ACCESS_TOKEN`**
      to `test`: a [Supabase access token](https://supabase.com/dashboard/account/tokens) with **Project**
      access to `fanfunnel test` only. The type check reads the hosted generator with it (the local
      `--db-url` generator emits different types and can never match `src/lib/data/db.types.ts`).
- [ ] **OWNER** (SUP-1): [GitHub environments](https://github.com/Guhlores-Team/fanfunnel/settings/environments) →
      **`production`**: Required reviewers = you ("Prevent self-review" off, you are the only owner);
      Deployment branches and tags = **Selected branches and tags** → add `main`. Then **Add environment
      secret** for `SUPABASE_PROD_PROJECT_REF`, `SUPABASE_PROD_DB_PASSWORD` and `SUPABASE_ACCESS_TOKEN`.
- [ ] **OWNER** (SUP-1): same page → **`test`**: add environment secrets `SUPABASE_TEST_PROJECT_REF` and
      `SUPABASE_TEST_DB_PASSWORD` only (TEST-only database access; every PR job can reach this environment).
      Optionally require your review (SUP-6; PR migration runs then wait for your click).
- [ ] **OWNER** (SC-02, batch 7): same page → **New environment `test-maintenance`**: Required reviewers = you;
      Deployment branches and tags = **Selected** → `dashboard-redesign` only. Add environment secrets
      `SUPABASE_ACCESS_TOKEN` (a token scoped to the TEST project only, like `SUPABASE_TEST_ACCESS_TOKEN`), `VERCEL_TOKEN` and
      `FANFUNNEL_TEST_CRON_SECRET`. The three manual jobs (`test-maintenance`, `preview-lcp`,
      `preview-feature-smoke`) read them from here since batch 7; until the environment exists they
      refuse to run. Why: the account token reaches LIVE, and the old `test` environment handed it to a
      `workflow_dispatch` job whose only guards lived in the dispatching branch's own script.
- [ ] **OWNER** (SUP-1, SUP-5): only after the environments hold their copies, delete the repository-level
      `SUPABASE_PROD_DB_PASSWORD`, `SUPABASE_PROD_PROJECT_REF`, `SUPABASE_ACCESS_TOKEN`, `VERCEL_TOKEN` and
      `FANFUNNEL_TEST_CRON_SECRET` in
      [Actions secrets](https://github.com/Guhlores-Team/fanfunnel/settings/secrets/actions). Keep the
      repository-level TEST trio (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
      `SUPABASE_SERVICE_ROLE_KEY`): the `supabase` and `login-ui` jobs use them.
- [ ] **OWNER** (SUP-1): in [Supabase access tokens](https://supabase.com/dashboard/account/tokens) revoke the
      token CI used until now. New tokens are scoped to one project: the LIVE-only one lives in `production`,
      the TEST-only one in `test` (`SUPABASE_TEST_ACCESS_TOKEN`) and `test-maintenance`.
- [ ] **OWNER** (SUP-5): in [Vercel tokens](https://vercel.com/account/settings/tokens) replace the CI
      `VERCEL_TOKEN` with one scoped to the `easy-simple-sites` team with the shortest expiry that covers the
      planned Preview measurements, stored only as the `test-maintenance` environment secret.
- [ ] **OWNER** (SC-02c): close the stale PR #42 (the `eager-volta-l8juq7` branch, still carrying the old
      unhardened workflow with a job-level account token) and delete stale remote branches; tag `archive/*`
      instead of keeping branches. Any push to such a branch runs its own old workflow with the `test`
      environment.
- [ ] **OWNER** (SUP-4): [Actions settings](https://github.com/Guhlores-Team/fanfunnel/settings/actions) →
      Workflow permissions = **Read repository contents and packages permissions**; untick "Allow GitHub
      Actions to create and approve pull requests"; Fork pull request workflows = **Require approval for
      all external contributors**; Actions permissions = allow actions by GitHub plus `supabase/setup-cli@*`,
      and tick **Require actions to be pinned to a full-length commit SHA** (every workflow already is).
- [ ] **OWNER** (SUP-4, OPS3-03): [Rulesets](https://github.com/Guhlores-Team/fanfunnel/settings/rules) → new branch
      ruleset for `main` (require a pull request, block force pushes and deletions; **required checks =
      `verify`, `schema-drift`, `supabase`, `login-ui` and the migration `test` job**; before batch 7 only the
      first three were required, so a PR could merge with the drift check or the TEST migration run red) and
      one for `dashboard-redesign` (block force pushes and deletions).
- [ ] **OWNER** (SUP-3, SC-03): [Security analysis](https://github.com/Guhlores-Team/fanfunnel/settings/security_analysis) →
      enable Dependabot alerts, Dependabot security updates, Secret scanning, Push protection and Private
      vulnerability reporting (checked 2026-11-10: all still off; `.github/dependabot.yml` now waits 7 days
      after a release before proposing it, so a hijacked package is not proposed the day it ships).
- [ ] **OWNER** (SUP-2): give Preview its own rate-limit store. In [Vercel storage](https://vercel.com/easy-simple-sites/~/stores)
      create a second Upstash Redis database and connect it to `fanfunnel` for **Preview** only; then in
      [Environment Variables](https://vercel.com/easy-simple-sites/fanfunnel/settings/environment-variables)
      set the current store's `KV_REST_API_URL`, `KV_REST_API_TOKEN`, `KV_URL`, `REDIS_URL` and
      `KV_REST_API_READ_ONLY_TOKEN` to **Production** only. Until then any branch build holds a write token
      to Production's rate limits.
- [ ] **OWNER** (SUP-10): [Build and Deployment](https://vercel.com/easy-simple-sites/fanfunnel/settings/build-and-deployment) →
      Node.js Version = **22.x** (matches `package.json` `engines`, CI and local builds; the project shows 24.x
      and Vercel already follows `engines` with a build warning). The Install Command needs no dashboard
      change: `vercel.json` sets `npm ci`, which overrides it.
- [ ] **OWNER** (SUP-8, SC-04, Q4): [Git settings](https://vercel.com/easy-simple-sites/fanfunnel/settings/git) → confirm
      **Git Fork Protection** is on. `vercel.json` is now an allow-list (only `main` builds from Git;
      `docs/PREVIEW_DEPLOY.md`); prove on the first code-only push to `main` that a Production deployment is
      still created.
- [ ] **OWNER** (OPS3-01, RS-05): [Functions settings](https://vercel.com/easy-simple-sites/fanfunnel/settings/functions) →
      confirm **Fluid compute** is on (the 300 s default duration the maintenance cron and slow-database
      paths rely on) and record the setting.
- [ ] **OWNER** (SUP-9): after real-phone Preview testing, [Deployment Protection](https://vercel.com/easy-simple-sites/fanfunnel/settings/deployment-protection) →
      Vercel Authentication (Standard Protection) for Previews. Until then Previews serve
      `X-Robots-Tag: noindex, nofollow` and a disallow-all `robots.txt`.
- [ ] **OWNER** (Q1): decide whether the repository stays public ([Settings](https://github.com/Guhlores-Team/fanfunnel/settings) → Danger Zone).
- [ ] **OWNER + AGENT** (SUP-11): treat the first Dependabot PR for `web-push` 4.x as untrusted until its diff is read.

## 3. Verify Auth and recovery on TEST; prepare LIVE separately

Auth email links are built from the project's **Site URL** only
(`{{ .SiteURL }}/auth/confirm?token_hash=…&type=…&next=<fixed page>`), never from the
requester-chosen `.RedirectTo` (batch 6, A1). So the Site URL must be the exact site the
e-mails should open, and the Redirect URL allow-list holds exact team-owned origins only
(no `*` in a host). Prepared templates are not proof of delivery or correct redirects.

- [ ] **OWNER + AGENT**: Review [TEST URL configuration](https://supabase.com/dashboard/project/snmcrmhgevfqggxdiomu/auth/url-configuration). Its intended Site URL is `https://fanfunnel-git-dashboard-redesign-easy-simple-sites.vercel.app` (the Preview alias: every e-mail link opens there); inspect the actual value, and cut the Redirect URLs to exact origins the team owns (remove any entry with `*` in the host, e.g. `https://*.vercel.app/**`). Never substitute the LIVE ref.
- [ ] **OWNER**: Review email confirmation and leaked-password protection; record unavailable plan features without purchasing anything. Keep confirmation ON. Also (batch 7, WU-11): custom SMTP through Resend in both projects (the built-in mailer sends 2 e-mails per hour project-wide), minimum password length 8, Email OTP expiry raised so admin invitations do not expire over lunch (max 24 h), the "Password changed" / "Email address changed" notices turned on, and the Secure email change decision recorded. The exact clicks: `docs/handoff/OWNER_STEPS.md` Stage 2.
- [ ] **OWNER**: Verify configured SMTP and the five [link templates](../supabase/templates/README.md): recovery, confirmation, magic link, invite and email change; review password/email security notices too. Do not blindly replace working settings merely because files exist.
- [ ] **OWNER**: Paste the five updated link templates (recovery, confirmation, magic link, invite, email change; batch 6, C1) into TEST **now** and into LIVE **at go-live** (Authentication → Emails → Templates). They link with `{{ .TokenHash }}`, verified by `/auth/callback` or `/auth/confirm`, so a link opened on another device or in a mail/Instagram in-app browser works. Until they are pasted, the old `{{ .ConfirmationURL }}` (PKCE) links keep working in the browser that asked for them, and a link opened elsewhere lands on `/login` with an explanation and a "new link" action. Admin "New account" invites need the updated `invite.html`. Then check on TEST: request a reset on one device and open the link on another; it must reach the new-password page.
- [ ] **OWNER**: Perform reset and email-change checks using a disposable TEST address you control, or explicitly authorize a defined TEST send. Confirm branded receipt, required confirmation links and return to TEST. An agent must not send real email without that authorization.
- [ ] **OWNER + AGENT**: Confirm two independent trusted TEST admins can sign in with their own two-factor and demonstrate recovery on a disposable creator. The owner has already enrolled FanFunnel admin two-factor; do not repeat enrollment or experiment on the only working admin.
- [ ] **OWNER**: For a separately approved future release, review the analogous [LIVE URL configuration](https://supabase.com/dashboard/project/ttlogfmogcccwiraaoae/auth/url-configuration), email protections, SMTP and templates. Intended LIVE Site URL is `https://fanfunnel.vercel.app` until a separately approved domain changes it. No current agent operation targets LIVE.

## 4. Verify configuration, original keys and operational recovery

Owner step-by-step: [`docs/handoff/GO_LIVE_KEYS.md`](handoff/GO_LIVE_KEYS.md) (checked against the real Vercel env list on 2026-11-04, names only).

Variable names by scope (see the checks below for how to verify each):

- [ ] **OWNER**: **Production** scope: LIVE `NEXT_PUBLIC_SUPABASE_URL`,
      `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`; `ADMIN_EMAILS` (your address);
      `FF_REQUIRE_SUPABASE=1`. **`NEXT_PUBLIC_ENABLE_DEBUG` must NOT be set.**
- [ ] **OWNER**: **Preview** scope: the TEST trio, the same `ADMIN_EMAILS`,
      `FF_REQUIRE_SUPABASE=1` and `NEXT_PUBLIC_ENABLE_DEBUG=1`.
- [x] **Done (env listing of 2026-11-04)**: the shared rate-limit store (A22) is configured. The
      Upstash integration injected `KV_REST_API_URL` and `KV_REST_API_TOKEN` (plus `KV_URL`,
      `REDIS_URL`, `KV_REST_API_READ_ONLY_TOKEN`) into **both** Production and Preview. Without
      them every route limit would be per serverless instance and the retention cron would report
      the store as `per_instance`; the first LIVE smoke check confirms it reads `shared`.
      **Open risk (SUP-2):** that one store is shared by Preview and Production, so every branch build
      holds a write token to Production's limits. Section 2 "Supply-chain settings" splits it.
- [ ] **OWNER**: **Production** scope, **required**, generated fresh for LIVE (never copied from Preview):
      `CRON_SECRET` (`openssl rand -hex 32`; without it the retention cron refuses to run and
      Admin › Errors alerts), `REWARD_ENCRYPTION_KEY` and `REWARD_CODE_FINGERPRINT_KEY` (each
      `openssl rand -base64 32`, Sensitive, backed up securely, never rotated), the web-push
      VAPID trio, and `RESEND_API_KEY` + `ALERT_EMAIL_TO` for alerts. Names, scopes and warnings:
      the table in [`DEPLOY.md` section 3](../DEPLOY.md#3-vercel-project-and-environment-variables).
      **Optional**, only during a reward-key rotation (procedure below): `REWARD_ENCRYPTION_KEY_PREVIOUS`
      and, when needed, `REWARD_ENCRYPTION_KEY_PREVIOUS_VERSION`; unset otherwise.
      **Known gap (env listing of 2026-11-04, names only):** Production is still missing
      `ADMIN_EMAILS`, `FF_REQUIRE_SUPABASE`, `CRON_SECRET`, `REWARD_ENCRYPTION_KEY`,
      `REWARD_CODE_FINGERPRINT_KEY`, the VAPID trio, `RESEND_API_KEY` and `ALERT_EMAIL_TO`
      (Preview has all but the two alert variables; `CRON_SECRET` is set on neither scope). Until
      they exist the 0063 startup canary reports the crypto configuration as missing and the
      retention cron / error alerts refuse to run; the first LIVE smoke check (section 9) must
      confirm System health is green. The owner's checklist: `docs/handoff/GO_LIVE_KEYS.md`.

- [ ] **OWNER + AGENT**: Review [Vercel environment settings](https://vercel.com/easy-simple-sites/fanfunnel/settings/environment-variables) by scope. Preview must use TEST URL/anon/service credentials; future Production must use LIVE credentials. Service keys remain server-only. `FF_REQUIRE_SUPABASE=1` prevents accidental mock fallback; `NEXT_PUBLIC_ENABLE_DEBUG=1` belongs only in Preview and must be absent from Production.
- [ ] **OWNER + AGENT**: Confirm server-controlled admin profiles and independent two-factor access. `ADMIN_EMAILS` is configuration, not a substitute for checking actual role/active/approval state or RLS.
- [ ] **OWNER + AGENT**: Verify the shared rate-limit service and failure behavior. Supported variable pairs are `UPSTASH_REDIS_REST_URL`/`UPSTASH_REDIS_REST_TOKEN` or `KV_REST_API_URL`/`KV_REST_API_TOKEN`. Without shared storage, bounded per-instance fallback does not provide a global distributed quota.
- [ ] **OWNER + AGENT**: Verify Preview's existing VAPID configuration without replacing it: `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` and `VAPID_SUBJECT`. Real installed-iPhone/Android receipt and privacy checks remain necessary. A future Production pair/configuration is a separate reviewed action.
- [ ] **OWNER + AGENT**: Know the reward-key rotation procedure before it is ever needed (it is
      the only supported way to change `REWARD_ENCRYPTION_KEY`; never swap the key in place):
      1. Generate the new key (`openssl rand -base64 32`) and back it up through the private
         operator path, next to the original.
      2. Set `REWARD_ENCRYPTION_KEY_PREVIOUS` to the key that is current now and, if the
         current version is not exactly one below the new one, `REWARD_ENCRYPTION_KEY_PREVIOUS_VERSION`
         to its version. Set `REWARD_ENCRYPTION_KEY` to the new key and bump
         `REWARD_ENCRYPTION_KEY_VERSION`. Keep `REWARD_CODE_FINGERPRINT_KEY` unchanged (set it to
         the ORIGINAL key first if the project still runs on version 1 without it).
      3. Redeploy. New rewards are sealed with the new key; stored rewards sealed with the
         previous key still open (`src/lib/rewards/crypto.ts` keyring, pinned by
         `rewards.test.ts`). Anything sealed under an older version than the previous one is
         refused, not mis-decrypted, so rotate one step at a time.
      4. Once no undelivered reward sealed under the previous version remains (check
         `prize_rewards` / `prize_reward_codes` key versions), remove the `_PREVIOUS` variables
         and redeploy. Record the rotation (who, when, versions) in the operator log.
- [ ] **OWNER + AGENT**: Securely back up the ORIGINAL `REWARD_ENCRYPTION_KEY`, its `REWARD_ENCRYPTION_KEY_VERSION` (default1 when unset), and the separate stable `REWARD_CODE_FINGERPRINT_KEY` through the existing private backup/operator path. Never rotate keys to silence an error, display values in logs or generate replacements and call them a backup. Review [instant delivery](INSTANT_DELIVERY.md).
- [ ] **OWNER + AGENT**: Complete a disposable TEST restore rehearsal before real-value inventory. Prove dummy reward decryption, erased-code non-reuse, financial/data relationships and canary health using the original keys. Specify whether database, Auth associations, public media bytes/storage metadata and configuration are covered; record exclusions. A database backup and a key backup are both required, and their existence alone is not a restore pass.
- [ ] **OWNER + AGENT**: After verified0063 rollout, inspect actual legacy erased/live-code and anchor counts, then follow the current System health result. Counts alone do not validate original keys or authorize initialization. Legacy erasure without an anchor requires the reviewed recovery path; never bless replacement keys or overwrite a mismatch.
- [ ] **AGENT**: Verify real authenticated TEST retention/storage maintenance and healthy key/inventory/reservation/credit diagnostics. Observe the actual daily scheduler's enqueue, HTTP and application completion; setup/manual invocation alone is insufficient. Vercel cron is Production-only; the reviewed TEST scheduler is separate.
- [ ] **OWNER**: After an explicitly authorized safe TEST alert, confirm actual receipt in the intended private inbox. Verify `RESEND_API_KEY`/`ALERT_EMAIL_TO` scope without exposing values. Monitoring code or a green UI does not prove email delivery.
- [ ] **OWNER + AGENT**: Before any future Production configuration, prepare its own original-key backups, restore proof, maintenance/alert plan and rollback compatibility. Do not copy Preview secrets or pretend TEST evidence proves LIVE operations.
- [ ] **AGENT**: Confirm the verified TEST Preview shows the teal TEST badge. A red environment badge is a stop condition.

## 5. Plan LIVE database-before-code ordering before any merge

**This section is future owner work, not current authorization.** A reviewed,
backed-up LIVE schema must be ready before code that requires it can serve traffic.

### The enforced gate (A39): Vercel Deployment Check on `db-migrations-production`

Vercel deploys `main` from Git on its own, so ordering cannot come from GitHub
alone. The gate that works with that setup is a **Vercel Deployment Check**:
Vercel still builds each Production deployment, but does not assign it to the
production domain until the named GitHub check on the same commit succeeds.

- The [migration workflow](../.github/workflows/supabase-migrations.yml) job
  `production` is named **`db-migrations-production`**. It runs on **every**
  push to `main` (the old `paths:` filter is gone, so code-only pushes get the
  check too), uses the `production` environment, runs `supabase db push --db-url`, then
  re-reads `supabase migration list --db-url` and fails unless the remote
  history holds every migration file in that commit and nothing unknown
  ([`scripts/ci/verify-migrations-applied.mjs`](../scripts/ci/verify-migrations-applied.mjs)).
  The session-pooler URL comes from the Management API with the LIVE-scoped token
  ([`scripts/ci/pooler-db-url.mjs`](../scripts/ci/pooler-db-url.mjs)); the pinned CLI never sees
  the token, because CLI 2.122.1 refuses project-scoped tokens and `supabase link` needs one.
  The TEST job runs the same read-back on pull requests and rehearses this URL path on TEST.
- With the Deployment Check required, new code is promoted only after that
  job passes; a failed, cancelled or never-approved job leaves the previous
  Production deployment serving. A code-only push is a verified no-op run.
- `node scripts/test/db-before-code.test.mjs` (CI `verify` job) pins the
  trigger, the job name, the push-then-verify order and this section.

**The first release cannot use this check.** `main` still holds the old workflow, whose job has no such name and is
path-filtered, so Vercel cannot offer the check and a rehearsal on `main` cannot produce it. The first release holds
the code by hand instead: **Auto-assign Custom Production Domains** is OFF
([Vercel → Settings → Environments → Production → Branch Tracking](https://vercel.com/easy-simple-sites/fanfunnel/settings/environments/production)),
so the merge builds a staged Production deployment that goes live only when the owner presses **Promote**, after
`db-migrations-production` is green. Promotion does not rebuild.

- [ ] **OWNER**: Before go-live day, turn that setting OFF.
- [ ] **OWNER + AGENT**: Prove it without touching `main`: redeploy the current Production deployment and check that every live address still serves the earlier deployment id. Vercel's documentation speaks of "custom production domains" and does not say what happens to `fanfunnel.vercel.app`, so this proof must cover that address too. If it moved, stop and agree another hold first.

Owner setup after the first release, once (nothing in the repo can turn it on). Do it in this order:

- [ ] **OWNER**: In [Vercel → Settings → Build and Deployment → Deployment Checks](https://vercel.com/easy-simple-sites/fanfunnel/settings/build-and-deployment#deployment-checks), select **Add Checks** → **GitHub** and require exactly `db-migrations-production`.
- [ ] **OWNER**: In [Vercel → Settings → Environments → Production](https://vercel.com/easy-simple-sites/fanfunnel/settings/environments/production), turn **Auto-assign Custom Production Domains** back ON, after the check above is required (Deployment Checks only promote with it on; ON without the check means no hold at all).
- [ ] **OWNER + AGENT**: Prove it on a **code-only** merge first (a one-line PR to `main` that changes no migration, before the next real release): the new Production deployment shows the check as pending and stays un-aliased until `db-migrations-production` is approved and green, then is promoted. Vercel's documentation describes the hold for "custom production domains"; this proof must show the `fanfunnel.vercel.app` alias held too. (`FF_MAINTENANCE` cannot cover the first release: the code on `main` before it does not read it.) Record the deployment and run links.
- [ ] **OWNER**: The `production` environment's required reviewer now applies to every `main` push. Approving a code-only run is approving a verified no-op; rejecting it keeps the old deployment live.

### The backup gate (batch 7, SC-01 / OPS-03)

The job's first real step, `Require a recent LIVE backup before touching PRODUCTION`
(`scripts/ci/require-prod-backup.mjs`), reads the Management API's backup list
for the LIVE project with the account token the job already holds and refuses
to run `supabase db push` unless a `COMPLETED` backup, or a PITR base backup,
is at most 36 hours old. Nothing in the CLI can take a backup without new
secrets (a `db dump` on a public-repository runner would only copy fan data
into a job log), so the gate verifies instead of creating. Pinned by
`scripts/test/prod-backup-gate.test.mjs`.

- [ ] **OWNER**: Before approving each `db-migrations-production` run, confirm today's backup is listed in Supabase → Database → Backups (Pro plan: daily, 7 kept). The gate checks the same list; approving a run that will fail the gate only costs a re-run. Put "approve only after today's backup is listed" in the `production` environment's description so the approval card says it.
- [ ] **OWNER**: The only override is the repository **variable** (Settings → Secrets and variables → Actions → Variables, not a secret) `PROD_BACKUP_POLICY` = `accept-no-backup`. It turns the refusal into a warning. Set it only knowingly (for example on a plan without backups, after a written decision), and delete it again afterwards. Nothing else bypasses the gate short of editing the workflow on `main`.

Residual gaps, stated plainly:

- **Owner setting.** Until the Deployment Check is configured in Vercel, or
  auto-assign is OFF for the first release, nothing holds the code; the repo
  cannot verify either setting. **Force Promote**,
  Instant Rollback, `vercel --prod` and a manual redeploy bypass it.
- **The first release is not expand-only.** `main` serves pre-0039 code;
  0069 revokes `INSERT` on `redemptions` from sessions, 0071 revokes `DELETE`
  on wheels and campaigns, 0070 changes the spin RPCs. Once 0039–0074 are
  applied, an **Instant Rollback to that old deployment breaks fulfilment and
  spins**. For this release, rollback means pausing the site and fixing
  forward (`RUNBOOK.md` § Roll back a deploy).
- **Play is paused for the first release.** The old site spends a credit, then
  records the play in a separate request, so a play that straddles the update
  could lose the credit. The owner runs `scripts/golive/pause-play.sql` in the
  LIVE SQL editor, waits 6 minutes and runs the read-only
  `scripts/golive/check-play.sql`, which finds a credit taken by a play that was
  neither recorded nor refunded; a trigger refuses every spend of a
  fan's balance, on the old and the new version, until
  `scripts/golive/resume-play.sql`. Refunds and grants still work.
  `scripts/db/liveUpgradeProbe.mjs` (in the drift check) rehearses this on a
  LIVE-shaped database with rows. These two pastes (pause, resume) are the only hand-run writes.
- **Old code meets the new schema.** The previous deployment keeps serving
  while migrations apply, so every migration must stay compatible with the
  code already live (expand, then contract in a later release). The check
  does not prove that; review it per migration.
- **Build time.** The new build runs before the check. It must not need the
  new schema at build time; keep build-time data reads out of the app.
- **Superseded commits.** The workflow's concurrency group replaces a pending
  run with a newer one, so an intermediate `main` commit can end cancelled and
  never be promoted; the newer commit carries its migrations.
- **Runtime schema-version check (0067): flags, does not fail closed.**
  `public.schema_version()` returns the migration level the database was
  built to (74 after 0074). It is a constant every migration redefines with
  its own number, not a read of `supabase_migrations.schema_migrations`: that
  table is not exposed through the Data API and is empty when SQL was pasted
  by hand, while the constant travels with the schema itself.
  `src/lib/operations/schemaVersion.test.ts` (in `npm test`) fails unless the
  newest migration redefines it to its own number, both snapshots end on it
  and the app's `EXPECTED_SCHEMA_VERSION` matches. It is granted to
  `service_role` only (revoked from `public`, `anon`, `authenticated`); the
  server reads it with the service client. A database **behind** the code's
  level (or without the function, i.e. before 0067) is shown in
  **Admin › System health**, fails the manual **Run checks now** and the daily
  maintenance cron (`/api/cron/retention`, HTTP 503), and is reported at server
  startup through the existing error/alert pipeline with a fixed message.
  A database **ahead** of the code passes (that is the normal DB-before-code
  order). The app keeps serving either way: a maintenance page was rejected
  because a false "behind" (a transient read error) would take the site down.
- [ ] **OWNER + AGENT**: After every LIVE migration, open **Admin › System health** on LIVE and confirm the schema line reads "as this release expects" (or "newer"), then **Run checks now**. A "behind" line means the code is live without its migration: roll the deployment back or apply the reviewed migration before relying on the new features.
- [ ] **OWNER**: Within the hour after the go-live promotion, as an admin on LIVE, **initialize the reward canary** (Admin › System health → **Run checks now**, and follow the key-protection prompt the first time). Until it exists the startup check alerts, the nightly job answers 503 and the heartbeat stays silent, so the monitors report a false "down".

### Merge-day checklist (OPS3-03: where a mistake is possible, and what prevents it)

Work through it in order on the day; every line names the mistake it prevents.

- [ ] **OWNER**: The ruleset requires `verify`, `schema-drift`, `supabase`, `login-ui` and the migration `test` job (section 2); a PR cannot merge with the drift check red.
- [ ] **OWNER**: Production env vars complete (`docs/handoff/GO_LIVE_KEYS.md`): the Supabase trio, `ADMIN_EMAILS`, `FF_REQUIRE_SUPABASE`, `CRON_SECRET`, the two reward keys, the VAPID trio, `RESEND_API_KEY`, `ALERT_EMAIL_TO`, `HEARTBEAT_URL`. A missing or mistyped key builds and deploys fine and then answers 500 on every database page; only the Vercel function log says why ("FanFunnel is misconfigured").
- [ ] **OWNER**: Read-only `supabase migration list --linked` against LIVE (or ask the agent for the exact command with the password entered by you): the Remote column must list 0001–0038. If it lists fewer, `docs/auto-migration-reconcile.sql` runs first, or `db push` re-runs 0001 against a populated database. Paste the result into the release note and update the status block at the top of `.github/workflows/supabase-migrations.yml`.
- [ ] **OWNER + AGENT**: The multi-agency check and the two 0073 checks (SQL below) return what they should, and the 0072 browser-role check has been rehearsed on a fresh TEST clone of LIVE's schema: a failure at 0071 leaves 0039–0070 applied with no rollback, while the old code keeps serving.
- [ ] **OWNER**: Today's LIVE backup is listed (the gate checks it too).
- [ ] **OWNER**: Auto-assign Custom Production Domains is OFF (above).
- [ ] **OWNER**: Run `scripts/golive/pause-play.sql` on LIVE ("play is paused"), wait 6 minutes, then run the read-only `scripts/golive/check-play.sql`: both lines `ok`, or stop (a play cut off before the pause left a credit to give back). Calling it off before the approval: run `scripts/golive/resume-play.sql`.
- [ ] **OWNER**: Merge the PR (section 8). Vercel builds a staged Production deployment; the migration job waits for your approval.
- [ ] **OWNER**: Approve `db-migrations-production` only after the lines above. Watch it: backup gate → `db push` → history read-back → green. The Production deployment must stay un-aliased until then. Red: do not promote, leave play paused, call the agent.
- [ ] **OWNER + AGENT**: Confirm the staged deployment is the merge commit, then **Promote** it. Open the site and one fan link, then run `scripts/golive/resume-play.sql` ("play is on").
- [ ] **OWNER**: Admin › System health on LIVE: schema "as this release expects", **Run checks now**, initialize the canary (above). Open one fan link and one `/verify/<id>` link.
- [ ] **OWNER**: Do **not** use Instant Rollback for this release (the previous deployment is pre-0039 code). If something is wrong: pause the site, then fix forward.

### Release plan before any merge

The current [migration workflow](../.github/workflows/supabase-migrations.yml)
runs TEST on pull requests and the gated Production job on every push to
`main`. Workflow concurrency and the environment approval alone do **not**
establish ordering; the Deployment Check above does, once configured.

- [ ] **OWNER + AGENT**: Prepare and approve a concrete release plan before any main merge. One option is owner-run pre-application of the exact reviewed migrations while the old code remains safely served, but only after proving old-code/new-schema compatibility. If that cannot be proved, prepare a separately reviewed traffic/deployment hold and restoration plan. Do not assume additive numbering makes an old deployment compatible; later auth/RPC contracts can deliberately retire old calls.
- [ ] **OWNER**: Verify a recoverable LIVE backup and the original-key backup, intended project identity and actual migration history. Keep LIVE credentials in approved private controls; the agent does not obtain or use them. Never run `supabase/reset.sql` on LIVE.
- [ ] **OWNER + AGENT**: Compare actual LIVE schema/history with the final checked commit, including required migrations 0001–0074 and any subsequently reviewed additions. Record exactly which migrations are missing; do not use a stale hardcoded “already applied” list. Required later scope includes 0059 Focus, 0060 Scratch, 0061 Bingo, 0062 account security, 0063 operational integrity, 0064 completeness gaps, 0065 per-fan game pins and batch-3 hardening, 0066 agency seat scopes, the approval notice and alert release, 0067 cancelled-prize stock and `schema_version()`, 0068 tenant boundaries, 0069 batch-4 integration hardening, 0070 one game resolution per play (the stress D4 deadlock), 0071 ledger guards, one agency per owner and lock order, 0072 advisor hardening (browser-role function privileges, foreign-key indexes, per-statement `auth.uid()` in 32 policies, the Terms version in `legal_terms_version()`, the fan-deletion redemption scrub), and 0073 batch-7 hardening (a row can never change creator, concurrency fixes on plays and prizes, link expiry, the delivery promise, the agency owner's seat and notices, consent evidence, the Terms change notice, retention of declined applications), and 0074 (an agency owner always holds the owner seat).
- [ ] **OWNER + AGENT**: If historical SQL was pasted manually, investigate history/schema divergence with a separate reviewed reconciliation plan and backup. Do not mark a migration applied merely to make CI green, infer execution from a history row, or assume a rerun is harmless.
- [ ] **OWNER + AGENT**: Review the existing ledger prechecks and migration-specific constraints on actual data, including negative balances/grants, stock and costs. A warning or skipped constraint is not proof of the intended invariant. Resolve unexpected counts before proceeding; do not repair financial records automatically.
- [ ] **OWNER**: Before any merge that brings migration 0071 (and with it 0072), check on LIVE that nobody owns more than one agency. 0071 allows one agency per account and stops with an error if it finds an account that owns two or more. The check only reads data and changes nothing. In the LIVE project, open **SQL Editor**, paste this line and press **Run**:

  ```sql
  select owner_id, count(*) from public.orgs group by owner_id having count(*) > 1;
  ```

  - **No rows** ("Success. No rows returned"): this step is done.
  - **One or more rows**: stop, do not merge. Each row is an account (`owner_id`) and how many agencies it owns. Contact that owner, agree which agency they keep, and with their approval merge the extra agencies into it or remove them. Then run the check again, and continue only when it returns no rows.
- [ ] **OWNER**: Before any merge that brings migration 0073, run the **go-live pre-check** on TEST, then on LIVE. It only reads; it changes nothing.
  1. Open the file [`scripts/golive/live-precheck.sql`](../scripts/golive/live-precheck.sql) on GitHub, press the copy button (top right of the file).
  2. Open the SQL Editor of the project: TEST https://supabase.com/dashboard/project/snmcrmhgevfqggxdiomu/sql/new, LIVE https://supabase.com/dashboard/project/ttlogfmogcccwiraaoae/sql/new
  3. Paste, press **Run**. One table comes back: `check`, `rows_found`, `verdict`.
  - **Every verdict starts with `ok`** (or `ok (not in this database yet)`): this step is done.
  - **Any verdict starts with `STOP`**: do not merge. Copy that row to the agent. It covers the multi-agency check above, negative balances, duplicate access requests, missing functions and columns, happy hours above 5x and webhook events the update would change, over-long text that 0073 would leave unprotected, and anything in the database the final 0073 check would refuse.

- [ ] **AGENT**: Replay caveat for 0073. `supabase/schema.sql` rebuilds a database from nothing and is safe on an empty one. Replaying it over a database that already holds batch-7 creator notices (`agency_dissolved`, `agency_owner_suspended`, `game_unlock_request`) fails where 0071 re-adds its narrower notice-kind rule. Never replay `schema.sql` or older migrations over TEST or LIVE; the workflow's `db push` applies only what is missing.
- [ ] **OWNER + AGENT**: 0072 ends with a check that stops it (nothing is applied) if a browser role (`anon`, or `authenticated` outside the reviewed list in the migration header) can still execute a SECURITY DEFINER function on LIVE; the error names each one. TEST showed one such drift (`org_add_creator`), which 0072 revokes itself. If LIVE names another, compare it with the migrations before deciding; do not widen the list to make it pass. Leaked-password protection is a Supabase Auth setting the owner turns on in TEST and LIVE (Authentication, Settings); no migration covers it.
- [ ] **OWNER**: **One story on who applies LIVE migrations (batch 7, OPS3-03 D7):** the workflow does, not a person. The owner merges the PR, then approves the `db-migrations-production` run in the `production` environment; that run verifies a LIVE backup, runs the pinned CLI's `supabase db push` in strict numeric order and reads the history back. Nobody runs `db push` from a laptop, nobody pastes migration SQL (the two play-pause files above are the only paste), and the agent never holds LIVE credentials. The only hand-run command on LIVE before merge day is the read-only `supabase migration list --linked` in the merge-day checklist above (and the reconcile SQL if it shows a gap). This runbook is not an instruction to execute anything now.
- [ ] **OWNER + AGENT**: Record actual completed application, re-read history and compare generated database types/schema with the exact release contract. Check Advisors and relevant invariants/security expectations. A success message or manually inserted history record is not enough. Failed, partial or uncertain application stops release pending inspection.
- [ ] **OWNER**: Confirm the reviewed DB-before-code plan is complete and authorizes admission of the new code only after every prerequisite is verified.

## 6. Optional chosen TEST data transfer — separate approval

**Only after section 5 is finished on LIVE** (migrations applied, history read back, new version promoted): the tool reads
tables and columns that 0059 and later create, so it stops on the old database.

The owner wants to keep selected TEST work at go-live. The tool is
[`scripts/golive/carry-over.mjs`](../scripts/golive/carry-over.mjs) (A38). It
exists and is tested; **running it against LIVE is not authorized by this
checklist** and the agent never runs it against a hosted project.

What it does: copies chosen creators' **configuration** from TEST to LIVE,
matched by Auth email. The LIVE account must already exist (the creator signs
up or is invited; the tool never creates Auth users or sends email) and be an
active, approved creator with the game features their games need.

| Carried | Never carried |
| --- | --- |
| Profile look and copy: theme, display name, public page address/tagline/tip link, chat intro/outro, creator note, notification and leaderboard preferences | Fans, fan passes, spins, attempts, grants, redemptions, wishlists, referrals, messages, check-ins, outreach |
| Unarchived games (wheel, scratch, bingo) with prizes and game config | Reward secrets (`prize_rewards`) and reward codes; archived games |
| Campaigns and their packs | Media bytes and rows, avatar and prize image URLs |
| Prize, wheel and DM templates; Focus setting | Webhooks, happy hours, role/approval/features/org/terms, Auth |

Changes on the way, each listed in the plan: every row gets a new
deterministic id; games arrive **paused**; link/text prizes become **manual**
(re-enter the link/text in LIVE); code prizes arrive with **0 stock** (add
codes in LIVE); a photo background falls back to `glow`; an avatar app icon
falls back to `neutral`; **Chase is off**. A plan still pointing at the TEST
project or at a TEST row id is blocked.

Safety rails: `--from-ref` must be TEST `snmcrmhgevfqggxdiomu` and `--to-ref`
must be LIVE `ttlogfmogcccwiraaoae` (equal refs are refused); each database
URL comes only from `CARRY_FROM_DB_URL` / `CARRY_TO_DB_URL` (a URL on the
command line is refused) and must name its own project; dry run is the
default and reads both sides in read-only transactions; `--apply` refuses any
blocked creator and then requires the exact typed line
`CARRY snmcrmhgevfqggxdiomu -> ttlogfmogcccwiraaoae: <sorted emails>`. Each
creator is one transaction that re-checks the LIVE account; the run stops at
the first failure and the JSONL resume log (`--resume-log`, default
`golive-carry-over-ttlogfmogcccwiraaoae.log.jsonl`) lets a re-run skip finished
creators. Without the log a re-run still inserts nothing twice (same ids), but
it re-applies profile fields, so keep the log.

Proof: `node scripts/golive/carry-over.test.mjs` (pure refusals, binding,
planner, SQL) and `node scripts/golive/carry-over.db.test.mjs` (two disposable
Postgres 16 databases built from `supabase/schema.sql`: dry run writes
nothing, blocked/unconfirmed applies write nothing, real triggers accept the
writes, re-runs change nothing, a mid-run failure rolls back and resumes). CI
runs both.

- [ ] **OWNER**: Identify the exact creator emails to keep; unselected TEST records do not move.
- [ ] **OWNER**: Make sure each chosen creator has a LIVE account that is approved and active, with the Scratch/Bingo features their games use (Admin in LIVE).
- [ ] **OWNER + AGENT**: Dry run (no `--apply`) from a private machine with `psql`, the two URLs in the environment only, and review the printed plan per creator: carried counts, "not carried" counts, notes and blockers. Keep emails, URLs and output private.
- [ ] **OWNER**: Approve the exact list only after the dry run and the section 4/5 prerequisites (LIVE backup first), then run with `--apply` and type the confirmation line yourself. Agents do not hold LIVE credentials.
- [ ] **OWNER + AGENT**: Verify one carried account in LIVE (games paused, prizes, campaigns, templates), then have the creator re-enter link/text rewards, add codes, re-upload photos and turn games on. Keep the resume log with the release evidence.
- Residual gaps: the hosted `postgres` role's privileges on LIVE and pooler behaviour are not exercised by the local test; carried rows keep their TEST `created_at`; the tool has never run against a hosted database.

## 7. Preview protection and old deployment retirement

- [ ] **OWNER + AGENT**: Complete the final Preview acceptance before changing access protection. Review [Vercel project settings](https://vercel.com/easy-simple-sites/fanfunnel/settings) → Deployment Protection; its prior setting was Standard Protection (`all_except_custom_domains`), but inspect current behavior and the intended real-device testing needs first.
- [ ] **OWNER**: Approve the concrete protection change when ready. In a private window, verify the intended Preview requires Vercel login while the LIVE domain remains accessible as intended. Do not generate bypass secrets or change Production protection incidentally.
- [ ] **AGENT**: Refresh the old immutable Preview inventory and prepare a concrete retirement/recreation-prevention plan after the replacement is fully verified. Stable-alias movement alone does not disable old endpoints or complete legacy-byte cleanup.
- [ ] **OWNER**: Review and explicitly approve any exact retirement list. Preserve all Production/current Preview deployments, Git history and TEST data. Deletion does not guarantee instant cancellation: verify no new requests reach legacy code, allow each old function's actual maximum execution bound, then reconcile any untracked bytes. No retirement is authorized by the general takeover instruction.

## 8. Future release approval and owner merge

- [ ] **AGENT**: Report the full checked SHA, both verification rounds, actual exact-SHA CI/TEST results, final audit status, hosted/manual evidence and outstanding limits. Confirm the branch has not advanced since the accepted Preview.
- [ ] **OWNER**: Explicitly approve that exact release only after sections 1–4, section 7 except switching Preview protection back on (that follows the release, `GO_LIVE_SIMPLE.md` 11.8), and everything in section 5 that comes before the merge, are complete. Section 6 (carry-over) follows the release. Any new code/schema change invalidates the affected sign-off and requires its checks again.
- [ ] **OWNER**: Perform the reviewed merge to `main` (the GitHub "Merge pull request" button, on your explicit decision); the coding agent does not merge or push `main`. `docs/handoff/OWNER_STEPS.md` Stage 8 says the same. Confirm which Production deployment serves traffic and its exact source.
- [ ] **OWNER**: Inspect the Production migration job (`db-migrations-production`, which runs on every `main` push) and approve it only under the reviewed plan. For the first release, promote the staged deployment by hand only after that job is green (section 5); later releases are held by the Deployment Check. Confirm genuine history/types before admitting new traffic.

## 9. Owner-operated LIVE smoke checks after separate release approval

These checks include writes and email; they are not “read-only” and do not grant
an agent permission to exercise Production.

- [ ] **OWNER**: Confirm the Production deployment is READY, the intended LIVE database is healthy and the reviewed schema is in place before use.
- [ ] **OWNER**: Confirm `https://fanfunnel.app` shows no TEST/debug badge and `?debug=1` cannot activate the debug console.
- [ ] **OWNER**: Follow the manual LIVE smoke with only controlled data: sign in, inspect sections, open a controlled fan link, perform the approved test play and fulfilment, then reconcile its records. Confirm real admin two-factor and normal-user denial.
- [ ] **OWNER**: If authorized, request and complete a controlled password reset; confirm branded receipt and return to the LIVE domain. Review final Terms/Privacy and actual alert/maintenance evidence.
- [ ] **OWNER**: Point an uptime monitor (UptimeRobot or similar) at `https://<live domain>/api/health`, not at `/` (the home page is CDN-cached and stays green while the database is down). It must read `200 {"ok":true}`; alert to your e-mail. Set `HEARTBEAT_URL` on Production to a heartbeat monitor's ping URL so a maintenance cron that stops is reported from outside ([runbook](RUNBOOK.md#watch-it-before-anything-breaks)).
- [ ] **OWNER**: Send a test e-mail to the support address (`LEGAL.contactEmail`, `support@fanfunnel.app`) from an outside account and confirm it arrives in the mailbox someone watches. It is the address for data-rights requests, lost authenticators, suspensions and legal notices; until the domain has inbound mail (MX), mail to it bounces.
- [ ] **OWNER**: Within the hour after promotion, initialize the reward canary (Admin › System health → **Run checks now**; section 5). Without it the nightly job answers 503 and the heartbeat monitor reports "down" the next morning.
- [ ] **OWNER**: The day after go-live, open Admin › System health and confirm **Maintenance job: last ran …** shows a run from the last 24 hours (not red), **Alert e-mails: ON**, and that the heartbeat monitor received its first ping.
- [ ] **OWNER**: Before approving each `db-migrations-production` run, confirm today's LIVE backup is listed in Supabase → Database → Backups. The job checks the same list before `supabase db push` and refuses without one (section 5, "The backup gate").
- [ ] **OWNER**: From now on follow `docs/OWNER_CHECKLIST.md` (every morning, every week, before every release, incident map).
- [ ] **OWNER**: Record the outcome and any required incident response. TEST success does not waive these LIVE checks.

## 10. Rollback and recovery

- [ ] **OWNER + AGENT**: Before release, identify the exact safe rollback deployment and prove its compatibility with the new database/auth contracts on TEST. Do not assume an older build is compatible with retired RPCs or that code rollback restores schema/data.
- [ ] **OWNER**: If a release fails, follow the rollback recipe in [`DEPLOY.md` § Rollback](../DEPLOY.md#rollback) and the [runbook](RUNBOOK.md#roll-back-a-deploy): Vercel Instant Rollback first, then a revert PR on main, then the old-code/new-schema check. **Exception, the go-live release:** the previous deployment is pre-0039 code, so Instant Rollback is wrong; pause the site and fix forward. Both are owner operations; preserve evidence and prevent an automatic redeploy of known-unsafe code.
- [ ] **OWNER**: Do not reverse migrations, reset LIVE, rotate reward keys or repair economic records as a shortcut. Follow the [runbook's restore steps](RUNBOOK.md#restore-from-backup-do-not-improvise) if data recovery is needed; record exactly what was restored and re-verify invariants before reopening traffic.
- [ ] **AGENT**: Reproduce/fix on a branch Preview with TEST data, repeat affected full verification/audit/hosted gates, then prepare a new concrete release for owner approval.
