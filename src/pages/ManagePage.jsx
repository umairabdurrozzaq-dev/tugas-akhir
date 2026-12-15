import { useState } from 'react';
import { Pencil, Star, Trash2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import TaskForm from '../components/TaskForm';

/**
 * Halaman pengelolaan tugas (CRUD lokal: tambah, edit, dan hapus).
 */
export default function ManagePage({
  tasks,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onTogglePriority,
}) {
  const location = useLocation();
  const [editingTask, setEditingTask] = useState(() => {
    const editId = location.state?.editTaskId;
    return editId ? tasks.find((t) => t.id === editId) || null : null;
  });
  const [feedback, setFeedback] = useState('');

  const showFeedback = (message) => {
    setFeedback(message);
    window.setTimeout(() => setFeedback(''), 3000);
  };

  const handleSave = (formValues) => {
    if (editingTask) {
      onUpdateTask(editingTask.id, formValues);
      setEditingTask(null);
      showFeedback('Perubahan tugas berhasil disimpan.');
    } else {
      onAddTask(formValues);
      showFeedback('Tugas baru berhasil ditambahkan.');
    }
  };

  const handleDelete = (task) => {
    const confirmed = window.confirm(`Yakin ingin menghapus tugas "${task.title}"?`);
    if (!confirmed) return;

    if (editingTask?.id === task.id) {
      setEditingTask(null);
    }
    onDeleteTask(task.id);
    showFeedback('Tugas berhasil dihapus.');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Kelola Tugas Belajar
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Tambah tugas baru, ubah detail yang sudah ada, atau hapus tugas yang tidak diperlukan.
        </p>
      </div>

      {feedback && (
        <div
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800"
        >
          {feedback}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <TaskForm
            key={editingTask?.id || 'new'}
            initialTask={editingTask}
            onSave={handleSave}
            onCancel={() => setEditingTask(null)}
          />
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900">
                Daftar Tugas Tersimpan ({tasks.length})
              </h2>
            </div>

            {tasks.length === 0 ? (
              <p className="rounded-lg border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
                Belum ada tugas tersimpan. Gunakan form di samping untuk menambahkan tugas pertama.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {tasks.map((task) => {
                  const isBeingEdited = editingTask?.id === task.id;
                  return (
                    <li
                      key={task.id}
                      className={`flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between ${
                        isBeingEdited ? 'bg-blue-50/50 -mx-2 px-2 rounded-lg' : ''
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                            {task.subject}
                          </span>
                          {task.isPriority && (
                            <span className="rounded bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700">
                              Prioritas
                            </span>
                          )}
                          {task.completed && (
                            <span className="rounded bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                              Selesai
                            </span>
                          )}
                        </div>
                        <Link
                          to={`/explore/${task.id}`}
                          className={`mt-1 block truncate text-sm font-semibold hover:text-blue-600 ${
                            task.completed ? 'text-slate-400 line-through' : 'text-slate-900'
                          }`}
                        >
                          {task.title}
                        </Link>
                        <p className="text-xs text-slate-500">Tenggat: {task.dueDate || '-'}</p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onTogglePriority(task.id)}
                          title={task.isPriority ? 'Hapus prioritas' : 'Tandai prioritas'}
                          aria-label="Toggle prioritas"
                          className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-amber-50 hover:text-amber-600"
                        >
                          <Star
                            className={`h-4 w-4 ${
                              task.isPriority ? 'fill-amber-400 text-amber-500' : ''
                            }`}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingTask(task)}
                          title="Edit tugas"
                          aria-label={`Edit ${task.title}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(task)}
                          title="Hapus tugas"
                          aria-label={`Hapus ${task.title}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Hapus
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
