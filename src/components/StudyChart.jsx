import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Title,
  Tooltip,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { SUBJECT_OPTIONS } from '../data/initialTasks';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

/**
 * Grafik batang jumlah tugas belajar per mata pelajaran.
 */
export default function StudyChart({ tasks }) {
  const completedCounts = SUBJECT_OPTIONS.map(
    (subject) => tasks.filter((t) => t.subject === subject && t.completed).length
  );
  const activeCounts = SUBJECT_OPTIONS.map(
    (subject) => tasks.filter((t) => t.subject === subject && !t.completed).length
  );

  const data = {
    labels: SUBJECT_OPTIONS,
    datasets: [
      {
        label: 'Belum Selesai',
        data: activeCounts,
        backgroundColor: '#2563eb',
        borderRadius: 6,
      },
      {
        label: 'Selesai',
        data: completedCounts,
        backgroundColor: '#10b981',
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
          precision: 0,
        },
      },
    },
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-slate-900">Distribusi Tugas per Mata Pelajaran</h2>
        <p className="text-xs text-slate-500">
          Otomatis diperbarui saat kamu menambah, menyelesaikan, atau menghapus tugas.
        </p>
      </div>
      <div className="h-64 w-full">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
