-- Phase 1 schema. Run in Supabase Dashboard > SQL Editor.
create type data_status as enum ('verified','updated_from_source','pending_verification','community_submitted');
create table districts(id smallint primary key, slug text unique not null, name_th text not null, name_en text not null);
create table categories(id smallint primary key, slug text unique not null, name_th text not null, name_en text not null);
create table places(
  id uuid primary key default gen_random_uuid(), slug text unique not null,
  category_id smallint not null references categories(id), district_id smallint not null references districts(id),
  name_th text not null, name_en text, description_th text, description_en text, address_th text,
  lat double precision, lng double precision, phone text, hours jsonb,
  status data_status not null default 'pending_verification', is_published boolean not null default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table place_sources(
  id bigint generated always as identity primary key, place_id uuid not null references places(id) on delete cascade,
  source_name text not null, source_url text, verified_at date, note text);
alter table districts enable row level security; alter table categories enable row level security;
alter table places enable row level security; alter table place_sources enable row level security;
-- Auto-grant is OFF, so grant explicitly. Read-only for the public web; no write access from the browser.
grant usage on schema public to anon, authenticated;
grant select on districts, categories, places, place_sources to anon, authenticated;
create policy read_districts on districts for select to anon, authenticated using (true);
create policy read_categories on categories for select to anon, authenticated using (true);
create policy read_published_places on places for select to anon, authenticated using (is_published);
create policy read_published_sources on place_sources for select to anon, authenticated
  using (exists (select 1 from places p where p.id = place_id and p.is_published));
insert into districts(id,slug,name_th,name_en) values
(1,'mueang-nakhon-phanom','เมืองนครพนม','Mueang Nakhon Phanom'),(2,'that-phanom','ธาตุพนม','That Phanom'),
(3,'renu-nakhon','เรณูนคร','Renu Nakhon'),(4,'pla-pak','ปลาปาก','Pla Pak'),(5,'tha-uthen','ท่าอุเทน','Tha Uthen'),
(6,'ban-phaeng','บ้านแพง','Ban Phaeng'),(7,'na-kae','นาแก','Na Kae'),(8,'si-songkhram','ศรีสงคราม','Si Songkhram'),
(9,'na-wa','นาหว้า','Na Wa'),(10,'phon-sawan','โพนสวรรค์','Phon Sawan'),(11,'na-thom','นาทม','Na Thom'),(12,'wang-yang','วังยาง','Wang Yang');
insert into categories(id,slug,name_th,name_en) values
(1,'restaurants','ร้านอาหาร','Restaurants'),(2,'cafes-drinks','คาเฟ่และเครื่องดื่ม','Cafés & Drinks'),
(3,'buffet-grills','บุฟเฟต์และปิ้งย่าง','Buffet & Grills'),(4,'hotels-stays','โรงแรมและที่พัก','Hotels & Stays'),
(5,'attractions','สถานที่ท่องเที่ยว','Attractions & Tourism'),(6,'shopping-markets','แหล่งช้อปปิ้งและตลาด','Shopping & Markets'),
(7,'transportation','การเดินทางและขนส่ง','Transportation'),(8,'healthcare','โรงพยาบาลและบริการสุขภาพ','Healthcare'),
(9,'local-services','บริการในท้องถิ่น','Local Services'),(10,'events-activities','กิจกรรมและเทศกาล','Events & Activities'),
(11,'lifestyle-family','ไลฟ์สไตล์และครอบครัว','Lifestyle & Family'),(12,'travel-essentials','ข้อมูลจำเป็นสำหรับนักท่องเที่ยว','Travel Essentials');
