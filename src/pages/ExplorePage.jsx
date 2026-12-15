import { useState } from 'react';
import { SearchX } from 'lucide-react';
import SearchFilterBar from '../components/SearchFilterBar';
import TaskCard from '../components/TaskCard';

/**
 * Halaman Explore untuk mencari, memfilter, dan menjelajahi daftar tugas belajar.
 */
export default function ExplorePage({ tasks, onToggleComplete, onTogglePriority }) {
  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const handleReset = () => {
    setSearch('');
    setSubject('all');
    setStatusFilter('all');
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.trim().toLowerCase());
    const matchesSubject = subject === 'all' || task.subject === subject;

    let matchesStatus = true;
    if (statusFilter === 'pending') matchesStatus = !task.completed;
    else if (statusFilter === 'completed') matchesStatus = task.completed;
    else if (statusFilter === 'priority') matchesStatus = task.isPriority;

    return matchesSearch && matchesSubject && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Explore Tugas Belajar
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Cari judul tugas, saring berdasarkan mata pelajaran, atau tampilkan khusus tugas prioritas.
        </p>
      </div>

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        subject={subject}
        onSubjectChange={setSubject}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        onReset={handleReset}
      />

      <div className="flex items-center justify-between text-xs font-medium text-slate-500">
        <span>
          Menampilkan {filteredTasks.length} dari {tasks.length} tugas
        </span>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <SearchX className="mx-auto h-10 w-10 text-slate-400" />
          <h2 className="mt-3 text-base font-semibold text-slate-900">
            Tidak ada tugas yang cocok
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Coba ubah kata kunci pencarian atau reset filter yang sedang aktif.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onTogglePriority={onTogglePriority}
            />
          ))}
        </div>
      )}
    </div>
  );
}
