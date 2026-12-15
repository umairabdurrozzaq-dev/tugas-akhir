import { BookOpenCheck, Code2, Database, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Halaman About yang menjelaskan tujuan aplikasi, fitur utama, dan teknologi yang digunakan.
 */
export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
            <BookOpenCheck className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Tentang StudyFlow</h1>
            <p className="text-sm text-slate-500">
              Study Planner untuk Tugas Akhir React Vibe Coding Challenge
            </p>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-700">
          <strong>StudyFlow</strong> membantu pelajar mencatat tugas dari berbagai mata pelajaran,
          memantau progres melalui ringkasan dan grafik, serta menandai tugas prioritas agar
          pekerjaan yang paling mendesak tidak terlewat.
        </p>

        <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <Layers className="h-5 w-5 text-blue-600" />
            <h2 className="mt-2 text-sm font-semibold text-slate-900">Arsitektur React</h2>
            <p className="mt-1 text-xs text-slate-600">
              Menggunakan functional components, state lifting di App, React Router DOM, dan custom
              hook.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <Database className="h-5 w-5 text-emerald-600" />
            <h2 className="mt-2 text-sm font-semibold text-slate-900">Penyimpanan Lokal & API</h2>
            <p className="mt-1 text-xs text-slate-600">
              Data CRUD tersimpan otomatis di browser via localStorage dan panel inspirasi memakai
              fetch() JSONPlaceholder.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <Code2 className="h-5 w-5 text-amber-600" />
            <h2 className="mt-2 text-sm font-semibold text-slate-900">Visualisasi & Gaya</h2>
            <p className="mt-1 text-xs text-slate-600">
              Dibangun dengan Vite, Tailwind CSS responsif, dan grafik batang interaktif Chart.js.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4 text-sm text-slate-600 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>Dibuat sebagai proyek individu React (data fiktif untuk demonstrasi).</span>
          <Link to="/" className="font-semibold text-blue-600 hover:underline">
            Kembali ke Dashboard →
          </Link>
        </div>
      </div>
    </div>
  );
}
