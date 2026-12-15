import { Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Halaman fallback untuk URL yang tidak ditemukan.
 */
export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-8 text-center shadow-xs">
      <Compass className="mx-auto h-12 w-12 text-blue-600" />
      <p className="mt-3 text-xs font-bold uppercase tracking-widest text-blue-600">404</p>
      <h1 className="mt-1 text-2xl font-bold text-slate-900">Halaman Tidak Ditemukan</h1>
      <p className="mt-2 text-sm text-slate-600">
        Maaf, URL yang kamu tuju tidak tersedia di aplikasi StudyFlow.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          to="/"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Kembali ke Dashboard
        </Link>
        <Link
          to="/explore"
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Buka Explore
        </Link>
      </div>
    </div>
  );
}
