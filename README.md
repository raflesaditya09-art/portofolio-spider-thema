# Rafles Aditya — Portfolio (React + Vite)

Struktur ini disesuaikan dengan folder project React kamu:

```
portfolio-react/
├── index.html
├── package.json
├── eslint.config.js
├── vite.config.js
├── .gitignore
├── public/
│   └── foto/              # foto project (diakses via path "/foto/...")
│       ├── ha.jpeg
│       ├── martabak.jpeg
│       ├── rashe.jpeg
│       └── smart.jpeg
└── src/
    ├── main.jsx            # entry point, import index.css
    ├── App.jsx             # merakit semua section + footer
    ├── App.css             # kosong, tempat style tambahan khusus App
    ├── index.css           # semua CSS asli (tidak diubah)
    ├── assets/
    │   └── image.png       # foto profil (di-import lewat JS)
    └── components/
        ├── navbar.jsx      # nav + toggle menu mobile (useState)
        ├── hero.jsx
        ├── about.jsx
        ├── skill.jsx       # data-driven (array SKILL_CATEGORIES)
        ├── project.jsx     # data-driven (array PROJECTS), pakai foto public
        └── contact.jsx     # form controlled (useState) + mailto submit
```

## Kenapa Foto Dipisah Jadi Dua Cara?

- **`public/foto/`** → untuk foto project (ha.jpeg, martabak.jpeg, dst).
  Karena berada di `public`, diakses langsung lewat path string:
  `src="/foto/ha.jpeg"` — Vite tidak memproses/bundle file ini, jadi kalau
  mau ganti foto tinggal timpa file dengan nama yang sama, tidak perlu
  rebuild import.
- **`src/assets/image.png`** → untuk foto profil di Hero. Karena di dalam
  `src`, di-import sebagai module (`import profileImg from "../assets/image.png"`)
  supaya di-bundle & di-hash otomatis oleh Vite (lebih optimal untuk aset
  yang jarang berubah).

Kalau kamu mau semua foto konsisten (semua di public ATAU semua di-import),
tinggal bilang — saya bisa sesuaikan lagi.

## Cara Menjalankan

```bash
npm install
npm run dev
```

Build production:
```bash
npm run build
```

Lint:
```bash
npm run lint
```

## Catatan Struktur

- Tidak ada `footer.jsx` terpisah di tree kamu, jadi footer saya taruh
  langsung inline di `App.jsx`. Kalau mau dipisah jadi komponen sendiri,
  tinggal bilang.
- `App.css` sengaja saya kosongkan (cuma komentar) karena semua styling asli
  sudah ada lengkap di `index.css`. File ini disiapkan kalau nanti kamu mau
  nambah gaya khusus tanpa utak-atik `index.css`.
- Semua nama komponen file lowercase sesuai tree (`navbar.jsx`, `hero.jsx`,
  dll), tapi nama fungsi/component di dalamnya tetap PascalCase
  (`export default function Navbar()`) sesuai konvensi React.

---

## Hak Akses (Admin & Pengunjung)

| Peran | Bisa apa |
|---|---|
| Pengunjung | Melihat portofolio dan daftar project (tanpa login) |
| Admin | Login di `/login`, lalu tambah / edit / hapus project + upload foto di `/admin` |

Keamanan dijaga di database (Row Level Security Supabase), bukan hanya di tampilan,
jadi pengunjung tidak bisa mengubah data walau memanggil API langsung.

### Setup (sekali saja)
1. Buat project gratis di https://supabase.com
2. Buka **SQL Editor**, jalankan seluruh isi `supabase/schema.sql`
3. **Authentication > Users > Add user**: buat akun admin (email + password)
4. Di SQL Editor jalankan: `update public.profiles set role = 'admin' where email = 'emailkamu@gmail.com';`
5. **Authentication > Sign In / Providers > Email**: matikan "Allow new users to sign up" supaya orang lain tidak bisa daftar
6. Salin `.env.example` jadi `.env`, isi URL dan anon key dari **Project Settings > API**
7. `npm install` lalu `npm run dev`

### Deploy ke Vercel
Tambahkan dua Environment Variables di Vercel (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`),
lalu deploy. `vercel.json` sudah menangani rute `/login` dan `/admin`.

Kalau `.env` belum diisi, website tetap jalan memakai data project bawaan.

### Skill yang bisa dikelola dari admin
Jalankan `supabase/skills.sql` sekali di Supabase SQL Editor (setelah `schema.sql`).
Setelah itu di `/admin` ada tab **Skill**: tambah/edit/hapus skill dan kategori,
atur level (%), urutan, dan icon (class Font Awesome, mis. `fa-brands fa-python`).
Kalau SQL ini belum dijalankan, website memakai daftar skill bawaan.

---

## Cara pakai singkat (versi final)
1. Ekstrak zip, buka folder yang berisi `package.json` di VS Code.
2. Terminal: `npm install` lalu `npm run dev` (file `.env` sudah disertakan).
3. Buka `http://localhost:5173/` (website) atau `/login` (admin).
4. Upload ke GitHub: `git init`, `git add .`, `git commit -m "versi final"`,
   `git branch -M main`, `git remote add origin <url-repo>`, `git push -u origin main --force`.
   File `.env` otomatis tidak ikut ter-upload (sudah ada di `.gitignore`).
5. Di Vercel isi Environment Variables `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
