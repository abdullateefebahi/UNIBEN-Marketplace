-- CLEANUP: Remove any existing triggers/functions to start fresh and avoid conflicts
drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user();

-- TABLE: Ensure the table exists with the correct columns
-- We use 'create table if not exists' to avoid errors if it's already there.
-- However, if it exists but is missing columns (like student_id), the insert will still fail.
-- To be safe, we will try to add the columns just in case the table exists but is old.

create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  full_name text,
  student_id text,
  campus text,
  role text default 'student',
  created_at timestamptz default now()
);

-- ADD COLUMNS safely (if they don't exist)
do $$
begin
  if not exists (select 1 from information_schema.columns where table_name='profiles' and column_name='student_id') then
    alter table public.profiles add column student_id text;
  end if;
  if not exists (select 1 from information_schema.columns where table_name='profiles' and column_name='campus') then
    alter table public.profiles add column campus text;
  end if;
    if not exists (select 1 from information_schema.columns where table_name='profiles' and column_name='full_name') then
    alter table public.profiles add column full_name text;
  end if;
end $$;

-- RLS: Enable security
alter table public.profiles enable row level security;

-- POLICIES: Drop old ones and re-create to ensure they are correct
drop policy if exists "Public profiles are viewable by everyone." on public.profiles;
create policy "Public profiles are viewable by everyone." on public.profiles for select using (true);

drop policy if exists "Users can insert their own profile." on public.profiles;
create policy "Users can insert their own profile." on public.profiles for insert with check (auth.uid() = id);

drop policy if exists "Users can update own profile." on public.profiles;
create policy "Users can update own profile." on public.profiles for update using (auth.uid() = id);

-- FUNCTION: The logic to copy data
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, student_id, campus)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'student_id',
    new.raw_user_meta_data ->> 'campus'
  );
  return new;
end;
$$;

-- TRIGGER: Connect the function to the event
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
