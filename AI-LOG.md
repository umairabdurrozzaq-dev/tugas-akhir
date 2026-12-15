# Catatan penggunaan AI

| Tahap | Prompt yang saya pakai | Hasil / masalah | Perubahan saya | Cara saya menguji |
|---|---|---|---|---|
| 1. Perancangan | Memilih ide Study Planner berdasarkan Panduan Tugas Akhir dan menyusun `DESIGN.md` berisi model data, rute, komponen, dan aliran state. | Rancangan awal lengkap mencakup seluruh syarat wajib, 7 komponen reusable, dan custom hook `useLocalStorage`. | Menyesuaikan daftar mata pelajaran dan fitur unik "Tandai Prioritas". | Memeriksa kelengkapan `DESIGN.md` terhadap daftar syarat wajib di panduan. |
| 2. Setup & Komponen Inti | Menyiapkan proyek Vite + React + Tailwind CSS serta membuat `useLocalStorage`, `Navbar`, `StatCard`, `StudyChart`, `SearchFilterBar`, `TaskCard`, `TaskForm`, dan `ApiInspirationPanel`. | Semua komponen dan halaman (`Dashboard`, `Explore`, `Detail`, `Manage`, `About`, `NotFound`) tersusun rapi dengan state lifting di `App.jsx`. | Menambahkan `vercel.json` untuk fallback SPA agar refresh di `/explore/:id` tidak 404 saat deploy. | Menjalankan `npm run build` dan memeriksa semua alur CRUD, search/filter, dan API di browser. |
| 3. Pengujian & Persiapan Demo | *(Isi setelah kamu menguji seluruh checklist di browser dan melakukan penyesuaian sebelum Demo Day)* | - | - | - |
