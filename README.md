# StudyFlow — Study Planner

Aplikasi perencana belajar berbasis web untuk membantu pelajar mencatat tugas dari berbagai mata pelajaran, menandai tugas prioritas, memantau progres lewat grafik, dan menyimpan perubahan secara persisten di browser.

## Fitur
- **Dashboard & Statistik:** Tiga kartu ringkasan (Total Tugas, Prioritas Aktif, Tugas Selesai) serta grafik batang Chart.js per mata pelajaran yang otomatis diperbarui.
- **Explore & Detail (`/explore`, `/explore/:id`):** Daftar tugas dinamis dengan pencarian judul, filter mata pelajaran, filter status/prioritas, dan halaman detail lengkap (termasuk penanganan ID tidak ditemukan).
- **Kelola Tugas (`/manage`):** Operasi CRUD lokal (Tambah, Edit, Hapus dengan konfirmasi) menggunakan satu controlled form dengan validasi input wajib.
- **Penyimpanan Persisten:** Custom hook `useLocalStorage` menyimpan semua perubahan secara otomatis di `localStorage`.
- **Panel Inspirasi API:** Mengambil contoh daftar tugas baca-saja dari JSONPlaceholder (`fetch()` + `useEffect`) dengan indikator loading, error handling, dan tombol salin ke daftar lokal.
- **Fitur Unik — Tandai Prioritas:** Menandai tugas mendesak dengan ikon bintang agar mudah disorot di Dashboard maupun disaring di Explore.
- **Navigasi & Responsif:** React Router DOM dengan penanda rute aktif, halaman About (`/about`), halaman 404 (`*`), dan tata letak responsif untuk ponsel maupun desktop.

## Tech stack
- React 19 (JavaScript/JSX) & Vite
- Tailwind CSS (`@tailwindcss/vite`)
- React Router DOM (`react-router-dom`)
- Chart.js (`chart.js` & `react-chartjs-2`)
- Lucide React (`lucide-react`)
- Native `fetch()` & `localStorage`

## Cara menjalankan
1. Clone repo ini.
2. Jalankan `npm install`.
3. Jalankan `npm run dev` untuk mode pengembangan.
4. Untuk mengecek production build, jalankan `npm run build` lalu `npm run preview`.

## Screenshot dan demo
- Demo online: *(isi setelah deploy ke Vercel/Netlify)*
- Slide deck proyek: *(isi tautan atau path slide)*
- Rekaman presentasi Jam.dev: *(isi tautan Jam.dev)*

## Dokumen
- [Rancangan proyek](DESIGN.md)
- [Catatan penggunaan AI](AI-LOG.md)

## Self-assessment
- [ ] Isi form dengan data valid. Item baru tampil dan dapat dibuka di halaman detail.
- [ ] Kirim input kosong atau tidak valid. Aplikasi menampilkan pesan dan tidak menyimpan perubahan.
- [ ] Edit dan hapus satu item. Periksa juga bahwa membatalkan konfirmasi hapus mempertahankan item.
- [ ] Coba search dan filter sendiri-sendiri dan bersama. Periksa pesan saat hasilnya kosong.
- [ ] Refresh setelah perubahan CRUD. Periksa daftar, kartu statistik, dan grafik.
- [ ] Uji API saat normal dan saat request gagal. Periksa pesan loading/error dan fungsi CRUD lokal.
- [ ] Buka langsung URL detail dan refresh pada URL produksi.
- [ ] Buka rute yang tidak tersedia dan ID yang tidak ada. Pastikan pengguna bisa kembali.
- [ ] Coba layar ponsel dan desktop, periksa console, lalu jalankan `npm run build` dan `npm run preview`.
