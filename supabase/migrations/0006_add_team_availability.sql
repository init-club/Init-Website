-- 0006 — Team availability on member profiles (Issue #36)
--
-- NOT YET APPLIED. Review, then run against the database.
--
-- Adds a single boolean the member controls from /profile-setup:
--   true  = "Open to Team"
--   false = "Not Available"
--
-- Defaults to false so nobody is advertised as available until they opt in.
--
-- No column-privilege change is needed. 0005 only revokes UPDATE on
-- specific admin-owned columns, so a new column stays writable by the
-- row's owner under the existing RLS policy, the same path
-- ProfileSetup already uses for `profile_completed`.
-- Reads: nothing here is sensitive, so the existing anon SELECT is kept.

BEGIN;

ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS open_to_team boolean NOT NULL DEFAULT false;

COMMIT;

-- Verify after applying:
--   select username, open_to_team from public.users limit 5;
