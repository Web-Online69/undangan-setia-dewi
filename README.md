# Undangan Setia & Dewi

Situs undangan digital Setia Gunarif & Dewi Rusnaningsih.

## GitHub Pages

Di **Settings → Pages**, pilih **GitHub Actions** sebagai sumber penerbitan. Workflow di `.github/workflows/deploy.yml` akan menerbitkan situs setiap ada perubahan ke branch `main`.

## Buku tamu Supabase

1. Buat proyek Supabase khusus untuk undangan.
2. Jalankan isi `supabase/schema.sql` di SQL Editor Supabase.
3. Isi `SUPABASE_URL` dan `SUPABASE_PUBLISHABLE_KEY` pada bagian pengaturan di `index.html`.
4. Jangan pernah menaruh service-role key di file situs publik.

Tabel buku tamu memakai Row Level Security. Pengunjung dapat membaca ucapan yang tampil dan mengirim ucapan baru; mereka tidak dapat mengubah atau menghapus ucapan.
