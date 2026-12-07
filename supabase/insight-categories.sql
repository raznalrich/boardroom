-- BoardRoom: new Insights categories (run once in Supabase -> SQL Editor).
-- Renames the five old categories and allows the two new ones. Safe to run more than once.
--
--   Economy        -> Business & Economy
--   Strategy       -> Leadership & Strategy
--   Technology     -> Technology & Innovation
--   Sustainability -> Sustainability & ESG
--   Finance        -> Finance & Investment
--   (new)          -> Entrepreneurship, Industry Perspectives

begin;

alter table public.insights drop constraint if exists insights_category_check;

update public.insights set category = case category
  when 'Economy'        then 'Business & Economy'
  when 'Strategy'       then 'Leadership & Strategy'
  when 'Technology'     then 'Technology & Innovation'
  when 'Sustainability' then 'Sustainability & ESG'
  when 'Finance'        then 'Finance & Investment'
  else category
end
where category in ('Economy', 'Strategy', 'Technology', 'Sustainability', 'Finance');

alter table public.insights add constraint insights_category_check check (category in (
  'Business & Economy', 'Leadership & Strategy', 'Technology & Innovation', 'Sustainability & ESG',
  'Finance & Investment', 'Entrepreneurship', 'Industry Perspectives'
));

commit;
