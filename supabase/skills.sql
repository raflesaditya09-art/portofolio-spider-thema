-- =====================================================
-- Jalankan file ini SEKALI di Supabase > SQL Editor
-- (menambah fitur skill yang bisa dikelola dari /admin)
-- Syarat: schema.sql sudah pernah dijalankan.
-- =====================================================

create table if not exists public.skill_categories (
  id uuid primary key default gen_random_uuid(),
  heading text not null,
  icon text not null default 'fa-solid fa-code',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.skill_categories(id) on delete cascade,
  name text not null,
  description text not null default '',
  icon text not null default 'fa-solid fa-star',
  level int not null default 50 check (level between 0 and 100),
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.skill_categories enable row level security;
alter table public.skills enable row level security;

-- semua orang boleh melihat, hanya admin yang boleh mengubah
drop policy if exists "kategori skill dibaca publik" on public.skill_categories;
create policy "kategori skill dibaca publik" on public.skill_categories for select using (true);
drop policy if exists "admin tambah kategori skill" on public.skill_categories;
create policy "admin tambah kategori skill" on public.skill_categories for insert with check (public.is_admin());
drop policy if exists "admin ubah kategori skill" on public.skill_categories;
create policy "admin ubah kategori skill" on public.skill_categories for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin hapus kategori skill" on public.skill_categories;
create policy "admin hapus kategori skill" on public.skill_categories for delete using (public.is_admin());

drop policy if exists "skill dibaca publik" on public.skills;
create policy "skill dibaca publik" on public.skills for select using (true);
drop policy if exists "admin tambah skill" on public.skills;
create policy "admin tambah skill" on public.skills for insert with check (public.is_admin());
drop policy if exists "admin ubah skill" on public.skills;
create policy "admin ubah skill" on public.skills for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin hapus skill" on public.skills;
create policy "admin hapus skill" on public.skills for delete using (public.is_admin());

-- Data awal (hanya diisi kalau tabel masih kosong).
-- Level (persen) adalah perkiraan, silakan ubah dari halaman /admin.
do $$
declare c1 uuid; c2 uuid; c3 uuid; c4 uuid;
begin
  if not exists (select 1 from public.skill_categories) then
    insert into public.skill_categories (heading, icon, sort_order) values ('Web Development','fa-solid fa-code',1) returning id into c1;
    insert into public.skill_categories (heading, icon, sort_order) values ('IoT & Embedded Systems','fa-solid fa-microchip',2) returning id into c2;
    insert into public.skill_categories (heading, icon, sort_order) values ('Programming & Computer Vision','fa-solid fa-brain',3) returning id into c3;
    insert into public.skill_categories (heading, icon, sort_order) values ('Tools & Environment','fa-solid fa-toolbox',4) returning id into c4;

    insert into public.skills (category_id, name, description, icon, level, sort_order) values
      (c1,'HTML','MARKUP LANGUAGE','fa-brands fa-html5',90,1),
      (c1,'CSS','STYLE SHEET','fa-brands fa-css3-alt',85,2),
      (c1,'JavaScript','PROGRAMMING','fa-brands fa-js',75,3),
      (c1,'Bootstrap','CSS FRAMEWORK','fa-brands fa-bootstrap',80,4),
      (c1,'Figma','UI/UX DESIGN','fa-brands fa-figma',80,5),

      (c2,'Arduino','MICROCONTROLLER','fa-solid fa-microchip',70,1),
      (c2,'C/C++','PROGRAMMING','fa-solid fa-terminal',60,2),
      (c2,'IoT','INTERNET OF THINGS','fa-solid fa-wifi',65,3),
      (c2,'Sensor Integration','SENSOR & HARDWARE','fa-solid fa-tower-broadcast',65,4),

      (c3,'Python','PROGRAMMING','fa-brands fa-python',70,1),
      (c3,'OpenCV','COMPUTER VISION','fa-solid fa-eye',60,2),
      (c3,'MediaPipe','AI FRAMEWORK','fa-solid fa-hand',55,3),

      (c4,'Git & GitHub','VERSION CONTROL','fa-brands fa-git-alt',75,1),
      (c4,'VS Code','CODE EDITOR','fa-solid fa-laptop-code',90,2),
      (c4,'Arduino IDE','DEVELOPMENT TOOL','fa-solid fa-microchip',70,3),
      (c4,'Laragon','LOCAL SERVER','fa-solid fa-server',70,4),
      (c4,'Cisco Packet Tracer','NETWORK SIMULATOR','fa-solid fa-network-wired',65,5),
      (c4,'Vercel','DEPLOYMENT','fa-solid fa-cloud',70,6),
      (c4,'InfinityFree','FREE HOSTING','fa-solid fa-globe',65,7),
      (c4,'Antigravity','AI CODE EDITOR','fa-solid fa-wand-magic-sparkles',60,8),
      (c4,'React Bits','UI COMPONENTS','fa-brands fa-react',55,9),
      (c4,'Bizagi Modeler','BPMN MODELING','fa-solid fa-diagram-project',60,10),
      (c4,'draw.io','DIAGRAM TOOL','fa-solid fa-shapes',70,11);
  end if;
end $$;
