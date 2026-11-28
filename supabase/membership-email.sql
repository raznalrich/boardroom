-- =====================================================================
-- BoardRoom: "membership approved" email (Edge Function send-approval-email)
-- Run in Supabase Dashboard -> SQL Editor AFTER membership.sql. Safe to run more than once.
--
-- 1. adds membership_applications.approval_email_sent_at  (when the approval email went out; null = not sent)
-- 2. clears it again when an application is declined or revoked, so a later re-approval sends a fresh email
--
-- The Edge Function claims the row by setting this column only while it is null, so pressing
-- Approve twice (or two admins at once) still sends a single email.
-- =====================================================================

alter table public.membership_applications add column if not exists approval_email_sent_at timestamptz;

-- Replaces the trigger function from membership.sql: same is_member logic, plus the email reset.
create or replace function public.sync_is_member() returns trigger language plpgsql as $$
begin
  new.is_member := (new.status = 'approved');
  if new.status <> 'approved' then
    new.approval_email_sent_at := null;
  end if;
  return new;
end $$;
