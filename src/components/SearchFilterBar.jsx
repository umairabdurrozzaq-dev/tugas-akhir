import { RotateCcw, Search } from 'lucide-react';
import { SUBJECT_OPTIONS } from '../data/initialTasks';

/**
 * Bilah pencarian dan filter kategori serta status/prioritas tugas.
 */
export default function SearchFilterBar({
  search,
  onSearchChange,
  subject,
  onSubjectChange,
  statusFilter,
  onStatusChange,
  onReset,
}) {
  const hasActiveFilter = search.trim() !== '' || subject !== 'all' || statusFilter !== 'all';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="relative md:col-span-5">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari judul tugas..."
            aria-label="Cari judul tugas"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div className="md:col-span-3">
          <select
            value={subject}
            onChange={(e) => onSubjectChange(e.target.value)}
            aria-label="Filter mata pelajaran"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="all">Semua Mata Pelajaran</option>
            {SUBJECT_OPTIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            aria-label="Filter status tugas"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="all">Semua Status</option>
            <option value="pending">Belum Selesai</option>
            <option value="completed">Sudah Selesai</option>
            <option value="priority">Prioritas Tinggi</option>
          </select>
        </div>

        <div className="md:col-span-1 flex items-stretch">
          <button
            type="button"
            onClick={onReset}
            disabled={!hasActiveFilter}
            title="Reset filter"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw className="h-4 w-4" />
            <span className="md:hidden">Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
