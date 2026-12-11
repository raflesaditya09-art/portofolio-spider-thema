-- =====================================================
-- Jalankan seluruh file ini di Supabase > SQL Editor
-- =====================================================

-- 1) Tabel profil: menyimpan peran (role) tiap akun
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  role text not null default 'visitor' check (role in ('admin', 'visitor')),
  created_at timestamptz not null default now()
);

-- Otomatis buat profil (role visitor) saat ada akun baru
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email);
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Fungsi cek admin (dipakai oleh policy)
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- 2) Tabel project
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  image_url text,
  link_url text,
  tags text[] not null default '{}',
  status text not null default 'Concept' check (status in ('Live', 'Prototype', 'Concept')),
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 3) Row Level Security: keamanan dijaga di server, bukan di tampilan
alter table public.profiles enable row level security;
alter table public.projects enable row level security;

-- profiles: user hanya boleh membaca profilnya sendiri; role TIDAK bisa diubah dari client
drop policy if exists "baca profil sendiri" on public.profiles;
create policy "baca profil sendiri" on public.profiles
  for select using (auth.uid() = id);

-- projects: semua orang boleh melihat, hanya admin yang boleh mengubah
drop policy if exists "projects dibaca publik" on public.projects;
create policy "projects dibaca publik" on public.projects
  for select using (true);

drop policy if exists "admin tambah project" on public.projects;
create policy "admin tambah project" on public.projects
  for insert with check (public.is_admin());

drop policy if exists "admin ubah project" on public.projects;
create policy "admin ubah project" on public.projects
  for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin hapus project" on public.projects;
create policy "admin hapus project" on public.projects
  for delete using (public.is_admin());

-- 4) Storage untuk foto project (bucket publik, upload hanya admin)
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

drop policy if exists "foto project dibaca publik" on storage.objects;
create policy "foto project dibaca publik" on storage.objects
  for select using (bucket_id = 'project-images');

drop policy if exists "admin upload foto" on storage.objects;
create policy "admin upload foto" on storage.objects
  for insert with check (bucket_id = 'project-images' and public.is_admin());

drop policy if exists "admin ubah foto" on storage.objects;
create policy "admin ubah foto" on storage.objects
  for update using (bucket_id = 'project-images' and public.is_admin());

drop policy if exists "admin hapus foto" on storage.objects;
create policy "admin hapus foto" on storage.objects
  for delete using (bucket_id = 'project-images' and public.is_admin());

-- 5) Data awal: 5 project lama kamu
insert into public.projects (title, description, image_url, tags, status, sort_order) values
 ('Smart Trash Bin','Project tempat sampah pintar berbasis Arduino dengan sensor dan sistem otomatis.','/foto/smart.jpeg','{MICROCONTROLLER,"ARDUINO IDE"}','Prototype',1),
 ('Website House of Flowers','Website toko bunga dengan tampilan menarik dan fitur interaktif.','/foto/rashe.jpeg','{HTML,CSS,JAVASCRIPT}','Live',2),
 ('UI/UX E-Commerce Martabak','Prototype desain aplikasi atau website untuk pemesanan martabak secara online, mulai dari melihat menu, memilih produk, hingga proses pemesanan.','/foto/martabak.jpeg','{FIGMA,"UI/UX"}','Concept',3),
 ('UI/UX E-Commerce Toko Motor','Prototype toko online yang menyediakan berbagai kebutuhan motor seperti ban, sparepart, oli, dan aksesoris.','/foto/ha.jpeg','{FIGMA,"UI/UX"}','Concept',4),
 ('Website E-Commerce Toko Sepeda','Website jual beli sepeda dengan katalog produk, informasi harga, dan tampilan responsif.','/foto/ha.jpeg','{HTML,CSS,BOOTSTRAP}','Live',5);

-- 6) Setelah membuat akun admin di Authentication > Users,
--    jadikan dia admin dengan menjalankan (ganti emailnya):
-- update public.profiles set role = 'admin' where email = 'emailkamu@gmail.com';
