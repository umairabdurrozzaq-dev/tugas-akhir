import { Calendar, CheckCircle2, Circle, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Kartu ringkasan satu tugas belajar dengan aksi cepat prioritas dan status selesai.
 */
export default function TaskCard({ task, onToggleComplete, onTogglePriority }) {
  return (
    <article
      className={`flex flex-col justify-between rounded-xl border bg-white p-4 shadow-xs transition hover:border-slate-300 ${
        task.isPriority && !task.completed
          ? 'border-amber-300 ring-1 ring-amber-200/70'
          : 'border-slate-200'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
              {task.subject}
            </span>
            {task.isPriority && (
              <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700 border border-amber-200">
                <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                Prioritas
              </span>
            )}
            {task.completed && (
              <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-200">
                Selesai
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onTogglePriority(task.id)}
            title={task.isPriority ? 'Hapus dari prioritas' : 'Tandai sebagai prioritas'}
            aria-label={task.isPriority ? 'Hapus dari prioritas' : 'Tandai sebagai prioritas'}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-amber-50 hover:text-amber-600"
          >
            <Star
              className={`h-4 w-4 ${
                task.isPriority ? 'fill-amber-400 text-amber-500' : ''
              }`}
            />
          </button>
        </div>

        <Link
          to={`/explore/${task.id}`}
          className={`mt-2.5 block text-base font-semibold leading-snug hover:text-blue-600 ${
            task.completed ? 'text-slate-400 line-through' : 'text-slate-900'
          }`}
        >
          {task.title}
        </Link>

        {task.notes && (
          <p className="mt-1.5 line-clamp-2 text-xs text-slate-500">{task.notes}</p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
          <Calendar className="h-3.5 w-3.5" />
          {task.dueDate || 'Tanpa tenggat'}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleComplete(task.id)}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
              task.completed
                ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {task.completed ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                Selesai
              </>
            ) : (
              <>
                <Circle className="h-3.5 w-3.5" />
                Tandai Selesai
              </>
            )}
          </button>

          <Link
            to={`/explore/${task.id}`}
            className="rounded-lg px-2.5 py-1 text-xs font-semibold text-blue-600 hover:bg-blue-50"
          >
            Detail
          </Link>
        </div>
      </div>
    </article>
  );
}
