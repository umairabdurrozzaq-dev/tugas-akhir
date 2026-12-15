import { ArrowLeft, Calendar, CheckCircle2, Circle, FileQuestion, Pencil, Star, Trash2 } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';

/**
 * Halaman detail satu tugas belajar berdasarkan parameter :id.
 */
export default function TaskDetailPage({
  tasks,
  onToggleComplete,
  onTogglePriority,
  onDeleteTask,
}) {
  const { id } = useParams();
  const navigate = useNavigate();

  const task = tasks.find((item) => item.id === id);

  if (!task) {
    return (
      <div className="mx-auto max-w-lg rounded-xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <FileQuestion className="mx-auto h-12 w-12 text-slate-400" />
        <h1 className="mt-4 text-xl font-bold text-slate-900">Tugas Tidak Ditemukan</h1>
        <p className="mt-2 text-sm text-slate-600">
          Tugas dengan ID <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">{id}</code>{' '}
          tidak tersedia atau sudah dihapus.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/explore"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Kembali ke Explore
          </Link>
          <Link
            to="/"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Ke Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    const confirmed = window.confirm(`Hapus tugas "${task.title}"?`);
    if (!confirmed) return;
    onDeleteTask(task.id);
    navigate('/explore');
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link
        to="/explore"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Explore
      </Link>

      <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
            {task.subject}
          </span>
          {task.isPriority && (
            <span className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              Prioritas Tinggi
            </span>
          )}
          <span
            className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold ${
              task.completed
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : 'border-blue-200 bg-blue-50 text-blue-700'
            }`}
          >
            {task.completed ? 'Sudah Selesai' : 'Sedang Berjalan'}
          </span>
        </div>

        <div>
          <h1 className="text-2xl font-bold text-slate-900">{task.title}</h1>
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-slate-500">
            <Calendar className="h-4 w-4" />
            Tenggat waktu: <strong className="text-slate-700">{task.dueDate || '-'}</strong>
          </p>
        </div>

        <div className="rounded-lg bg-slate-50 p-4 border border-slate-100">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Catatan Belajar
          </h2>
          <p className="mt-1.5 whitespace-pre-line text-sm text-slate-700">
            {task.notes ? task.notes : 'Tidak ada catatan tambahan untuk tugas ini.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleComplete(task.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                task.completed
                  ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {task.completed ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Tandai Belum Selesai
                </>
              ) : (
                <>
                  <Circle className="h-4 w-4" />
                  Tandai Selesai
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onTogglePriority(task.id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Star
                className={`h-4 w-4 ${
                  task.isPriority ? 'fill-amber-400 text-amber-500' : 'text-slate-400'
                }`}
              />
              {task.isPriority ? 'Hapus Prioritas' : 'Jadikan Prioritas'}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/manage"
              state={{ editTaskId: task.id }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Pencil className="h-4 w-4" />
              Edit
            </Link>
            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700 hover:bg-rose-100"
            >
              <Trash2 className="h-4 w-4" />
              Hapus
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
