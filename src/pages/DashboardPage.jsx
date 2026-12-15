import { CheckCircle2, ClipboardList, Plus, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import ApiInspirationPanel from '../components/ApiInspirationPanel';
import StatCard from '../components/StatCard';
import StudyChart from '../components/StudyChart';
import TaskCard from '../components/TaskCard';

/**
 * Halaman utama Dashboard dengan ringkasan statistik, grafik, prioritas, dan panel API.
 */
export default function DashboardPage({
  tasks,
  onAddTask,
  onToggleComplete,
  onTogglePriority,
}) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const activePriorityTasks = tasks.filter((t) => t.isPriority && !t.completed);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Ringkasan Belajar
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Pantau progres tugas sekolah, fokus pada prioritas, dan kelola jadwalmu.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/explore"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Lihat Semua
          </Link>
          <Link
            to="/manage"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Tambah Tugas
          </Link>
        </div>
      </div>

      {/* Tiga kartu statistik */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Tugas"
          value={totalTasks}
          subtitle={`${totalTasks - completedTasks} tugas masih aktif`}
          icon={ClipboardList}
          accent="blue"
        />
        <StatCard
          title="Prioritas Aktif"
          value={activePriorityTasks.length}
          subtitle="Tugas mendesak yang perlu didahulukan"
          icon={Star}
          accent="amber"
        />
        <StatCard
          title="Tugas Selesai"
          value={completedTasks}
          subtitle={
            totalTasks > 0
              ? `${Math.round((completedTasks / totalTasks) * 100)}% dari total target`
              : 'Belum ada tugas tercatat'
          }
          icon={CheckCircle2}
          accent="emerald"
        />
      </div>

      {/* Grafik dan panel API */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <StudyChart tasks={tasks} />
        </div>
        <div className="lg:col-span-5">
          <ApiInspirationPanel onImportTask={onAddTask} />
        </div>
      </div>

      {/* Sorotan tugas prioritas */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Fokus Prioritas Saat Ini</h2>
          <Link to="/explore" className="text-sm font-medium text-blue-600 hover:underline">
            Buka Explore →
          </Link>
        </div>

        {activePriorityTasks.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            Tidak ada tugas prioritas yang belum selesai. Tandai bintang pada tugas untuk menyorotnya di sini.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {activePriorityTasks.slice(0, 3).map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleComplete={onToggleComplete}
                onTogglePriority={onTogglePriority}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
