# DESIGN — StudyFlow (Study Planner)

## Masalah dan pengguna
- **Masalah yang ingin saya selesaikan:** Pelajar sering kewalahan melacak tugas belajar dari berbagai mata pelajaran, sehingga tugas yang mendesak terlewat atau menumpuk menjelang tenggat waktu.
- **Pengguna utama:** Pelajar / siswa yang ingin mengatur jadwal belajar, memantau progres tugas, dan menandai tugas prioritas secara mandiri di browser.
- **Aksi utama pengguna:** Mencatat tugas belajar baru, mencari & memfilter tugas berdasarkan mata pelajaran/status, menandai tugas prioritas, memperbarui status selesai, serta memantau ringkasan progres belajar di dashboard.

## Fitur
- **Fitur wajib yang akan saya buat:**
  - Dashboard dengan 3 kartu statistik dan 1 grafik Chart.js yang berubah dinamis mengikuti data lokal.
  - Halaman Explore dengan daftar tugas dinamis, pencarian judul, dan filter kategori/status.
  - Halaman Detail (`/explore/:id`) dengan penanganan ID tidak ditemukan.
  - Halaman Manage (`/manage`) dengan CRUD lokal (Create, Read, Update, Delete dengan konfirmasi) menggunakan satu controlled form dengan validasi.
  - Custom hook `useLocalStorage` untuk menyimpan data secara persisten di browser.
  - Fetch data baca-saja dari API publik JSONPlaceholder (`https://jsonplaceholder.typicode.com/todos?userId=1`) dengan status loading, hasil, dan error handling.
  - Halaman About, halaman Not Found (`*`), navigasi aktif, dan tampilan responsif ponsel & desktop.
- **Fitur unik pilihan saya:**
  - **Tandai Prioritas (`isPriority`):** Pengguna dapat menandai tugas sebagai prioritas tinggi sehingga muncul dengan badge khusus, terhitung di kartu statistik, dan bisa difilter langsung agar tugas mendesak mudah ditemukan.
- **Tambahan jika semua fitur wajib sudah lolos uji:**
  - Tombol "Salin ke Daftar Saya" pada panel inspirasi tugas JSONPlaceholder dan tombol "Reset Filter" di halaman Explore.

## Halaman dan alur pengguna
| Route | Isi halaman | Aksi utama |
|---|---|---|
| `/` | Sambutan, 3 kartu statistik (Total, Prioritas Aktif, Selesai), grafik Chart.js tugas per mata pelajaran, dan panel inspirasi tugas dari API JSONPlaceholder | Memantau progres belajar, melihat grafik, dan mencoba muat ulang / salin inspirasi API |
| `/explore` | Daftar tugas belajar dinamis, search bar judul, filter mata pelajaran & status/prioritas | Mencari tugas, memfilter daftar, toggle status/prioritas, dan membuka detail |
| `/explore/:id` | Informasi lengkap satu tugas (judul, mata pelajaran, tenggat, prioritas, status, catatan) | Melihat detail, mengubah status/prioritas, atau kembali jika ID tidak ditemukan |
| `/manage` | Daftar ringkas tugas lokal dan satu form terpadu (Tambah / Edit tugas) | Menambah tugas baru, memilih tugas untuk diedit, dan menghapus tugas dengan konfirmasi |
| `/about` | Tujuan aplikasi StudyFlow, panduan singkat, dan info pembuat yang aman dibagikan | Membaca informasi aplikasi |
| `*` | Pesan halaman tidak ditemukan (404) dan tautan kembali ke Dashboard | Kembali ke `/` |

**Alur utama:** Buka Dashboard → lihat ringkasan & grafik → buka `/explore` untuk mencari/filter tugas → klik salah satu tugas ke `/explore/:id` → buka `/manage` untuk tambah/edit/hapus tugas → refresh halaman untuk memastikan perubahan tersimpan di `localStorage` dan grafik/statistik ikut berubah.

## Sketsa tampilan
- **Referensi Design System:** [Atlassian Design · Foundations](https://atlassian.design/foundations) & [GitHub Primer · Product UI](https://primer.style/product/) — menggunakan palet netral bersih (`slate-50` background, `white` kartu dengan border `slate-200`), warna aksen utama biru (`blue-600`) untuk aksi utama, serta badge semantik (`amber` untuk prioritas, `emerald` untuk selesai).
- **Desktop:** Navbar horizontal di bagian atas dengan logo dan tautan navigasi aktif. Dashboard menampilkan 3 kartu statistik sejajar (grid 3 kolom), diikuti grid 2 kolom untuk grafik Chart.js dan panel API JSONPlaceholder. Halaman Manage membagi form di sisi kiri dan daftar item di sisi kanan.
- **Mobile:** Navbar berubah menjadi tombol menu hamburger yang bisa dibuka/tutup. Semua grid kartu statistik, grafik, form, dan daftar menumpuk vertikal 1 kolom agar nyaman disentuh dan dibaca.
- **Kondisi UI:**
  - Daftar kosong / hasil pencarian nihil: menampilkan pesan ramah dan tombol reset filter.
  - Input invalid pada form: menampilkan pesan error di bawah/atas form tanpa menyimpan data.
  - API loading: menampilkan skeleton/teks "Memuat inspirasi tugas...".
  - API error: menampilkan pesan error yang jelas + tombol "Coba Lagi" sementara koleksi lokal tetap berjalan normal.

## Model data
- **Nama entitas utama:** `Task` (Tugas Belajar)
- **Field dan tipe data:**
  - `id`: `string` (ID unik stabil, mis. `"task-1"` atau `crypto.randomUUID()`)
  - `title`: `string` (judul tugas, wajib diisi)
  - `subject`: `string` (mata pelajaran: `"Matematika"`, `"Pemrograman"`, `"Bahasa Inggris"`, `"Sains"`, `"Lainnya"`)
  - `dueDate`: `string` (format `YYYY-MM-DD`)
  - `isPriority`: `boolean` (penanda fitur unik prioritas)
  - `completed`: `boolean` (status selesai atau belum)
  - `notes`: `string` (catatan tambahan opsional)
- **Contoh satu item:**
  ```json
  {
    "id": "task-1",
    "title": "Latihan Soal Persamaan Kuadrat",
    "subject": "Matematika",
    "dueDate": "2026-12-15",
    "isPriority": true,
    "completed": false,
    "notes": "Kerjakan halaman 42 nomor 1 sampai 10."
  }
  ```
- **Sumber data awal:** 7 data fiktif di `src/data/initialTasks.js`.
- **Key localStorage:** `"studyflow_tasks_v1"`
- **API baca-saja dan lokasi tampilannya:**
  - URL: `https://jsonplaceholder.typicode.com/todos?userId=1&_limit=5`
  - Lokasi tampil: Panel "Inspirasi Target Belajar (API)" di halaman Dashboard (`/`).

## Komponen dan aliran data
| Komponen | Tanggung jawab | Props / callback |
|---|---|---|
| `Navbar` | Navigasi antar halaman dengan penanda route aktif & menu responsif | (menggunakan `NavLink` React Router) |
| `StatCard` | Menampilkan satu angka ringkasan, judul, dan ikon | `title`, `value`, `subtitle`, `accent` |
| `StudyChart` | Merender grafik batang Chart.js jumlah tugas per mata pelajaran | `tasks` |
| `SearchFilterBar` | Input search judul, filter mata pelajaran, filter status/prioritas, dan reset | `search`, `onSearchChange`, `subject`, `onSubjectChange`, `statusFilter`, `onStatusChange`, `onReset` |
| `TaskCard` | Menampilkan ringkasan satu tugas, badge prioritas/selesai, dan aksi cepat | `task`, `onToggleComplete`, `onTogglePriority`, `onDelete` (opsional) |
| `TaskForm` | Controlled form tambah & edit tugas dengan validasi input wajib | `initialTask`, `onSave`, `onCancel` |
| `ApiInspirationPanel` | Fetch API JSONPlaceholder via `useEffect`, tampilkan loading/error/hasil | `onImportTask` |

- **Pemilik state daftar:** `App.jsx` menyimpan state `tasks` menggunakan custom hook `useLocalStorage("studyflow_tasks_v1", initialTasks)` dan meneruskan data + handler (`addTask`, `updateTask`, `deleteTask`, `toggleComplete`, `togglePriority`) ke halaman yang membutuhkan (state lifting).
- **Setelah form disimpan:** `TaskForm` memvalidasi input, memanggil `onSave(formData)`, lalu parent (`ManagePage` -> `App`) memperbarui array `tasks` tanpa mutasi langsung dan `useLocalStorage` otomatis menyimpannya ke `localStorage`.
- **Hook yang dipakai:** `useState`, `useEffect`, dan custom hook `useLocalStorage`.
- **Angka ringkasan dan grafik dihitung dari:** Array `tasks` saat ini di `App.jsx` menggunakan `.length` dan `.filter()` / `.reduce()`.

## Kriteria selesai
- [ ] Pengguna dapat menambah, melihat, mengedit, dan menghapus item.
- [ ] Perubahan tetap ada setelah refresh.
- [ ] Search, filter, detail, statistik, dan fitur unik (prioritas) berfungsi.
- [ ] Loading/error API, input invalid, dan rute tidak valid (`*` dan `/explore/:id` yang tidak ada) bisa didemokan.
- [ ] Tampilan ponsel dan desktop sudah diuji.
