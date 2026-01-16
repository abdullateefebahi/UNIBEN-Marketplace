-- Create a table for products
create table public.products (
  id uuid default gen_random_uuid() primary key,
  seller_id uuid references public.profiles(id) not null,
  title text not null,
  description text,
  price numeric not null,
  category text not null,
  location text,
  hall text,
  image_url text, -- For now, single image
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.products enable row level security;

-- Policies
create policy "Products are viewable by everyone."
  on products for select
  using ( true );

create policy "Users can list their own products."
  on products for insert
  with check ( auth.uid() = seller_id );
  
create policy "Users can update their own products."
  on products for update
  using ( auth.uid() = seller_id );

create policy "Users can delete their own products."
  on products for delete
  using ( auth.uid() = seller_id );

-- Storage bucket for product images
insert into storage.buckets (id, name, public) 
values ('product_images', 'product_images', true)
on conflict (id) do nothing;

create policy "Product images are publicly accessible."
  on storage.objects for select
  using ( bucket_id = 'product_images' );

create policy "Authenticated users can upload product images."
  on storage.objects for insert
  with check ( bucket_id = 'product_images' and auth.role() = 'authenticated' );
