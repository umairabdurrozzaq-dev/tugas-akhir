import { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Plus, RefreshCw, Sparkles } from 'lucide-react';

const API_URL = 'https://jsonplaceholder.typicode.com/todos?userId=1&_limit=5';

/**
 * Panel inspirasi tugas belajar dari API publik JSONPlaceholder (baca-saja).
 */
export default function ApiInspirationPanel({ onImportTask }) {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [importedIds, setImportedIds] = useState([]);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let isCancelled = false;

    async function loadInspirations() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`Gagal memuat data (HTTP ${response.status})`);
        }
        const data = await response.json();
        if (!isCancelled) {
          setTodos(data);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(err.message || 'Terjadi kesalahan saat menghubungi API.');
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    }

    loadInspirations();
    return () => {
      isCancelled = true;
    };
  }, [reloadCount]);

  const handleReload = () => {
    setReloadCount((prev) => prev + 1);
  };

  const handleImport = (todo) => {
    onImportTask({
      title: todo.title,
      subject: 'Lainnya',
      dueDate: new Date().toISOString().slice(0, 10),
      isPriority: false,
      completed: Boolean(todo.completed),
      notes: 'Diimpor dari inspirasi API JSONPlaceholder.',
    });
    setImportedIds((prev) => [...prev, todo.id]);
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900">
              <Sparkles className="h-4 w-4 text-blue-600" />
              Inspirasi Target Belajar (API)
            </h2>
            <p className="text-xs text-slate-500">
              Contoh daftar tugas dari JSONPlaceholder. Koleksi lokalmu tetap aman walau API gagal.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReload}
            disabled={loading}
            title="Muat ulang dari API"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Muat Ulang
          </button>
        </div>

        {loading && (
          <div className="space-y-2.5 py-2" aria-live="polite">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-12 animate-pulse rounded-lg bg-slate-100" />
            ))}
            <p className="text-center text-xs text-slate-500">Memuat inspirasi tugas dari API...</p>
          </div>
        )}

        {!loading && error && (
          <div
            role="alert"
            className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800"
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <div>
                <p className="font-semibold">Tidak dapat memuat inspirasi API</p>
                <p className="mt-0.5 text-xs text-rose-700">{error}</p>
                <button
                  type="button"
                  onClick={handleReload}
                  className="mt-2.5 rounded-md bg-rose-600 px-3 py-1 text-xs font-semibold text-white hover:bg-rose-700"
                >
                  Coba Lagi
                </button>
              </div>
            </div>
          </div>
        )}

        {!loading && !error && (
          <ul className="divide-y divide-slate-100">
            {todos.map((todo) => {
              const isImported = importedIds.includes(todo.id);
              return (
                <li key={todo.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-800 capitalize">
                      {todo.title}
                    </p>
                    <p className="text-xs text-slate-500">
                      Status contoh: {todo.completed ? 'Selesai' : 'Belum selesai'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleImport(todo)}
                    disabled={isImported}
                    className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                      isImported
                        ? 'bg-emerald-50 text-emerald-700 cursor-default'
                        : 'border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100'
                    }`}
                  >
                    {isImported ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Disalin
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        Salin
                      </>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
