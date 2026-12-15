import { useState } from 'react';
import { AlertCircle, Save, X } from 'lucide-react';
import { SUBJECT_OPTIONS } from '../data/initialTasks';

const EMPTY_FORM = {
  title: '',
  subject: SUBJECT_OPTIONS[0],
  dueDate: '',
  isPriority: false,
  completed: false,
  notes: '',
};

/**
 * Form terkendali untuk menambah atau mengedit satu tugas belajar dengan validasi input wajib.
 */
export default function TaskForm({ initialTask, onSave, onCancel }) {
  const [formData, setFormData] = useState(() =>
    initialTask
      ? {
          title: initialTask.title || '',
          subject: initialTask.subject || SUBJECT_OPTIONS[0],
          dueDate: initialTask.dueDate || '',
          isPriority: Boolean(initialTask.isPriority),
          completed: Boolean(initialTask.completed),
          notes: initialTask.notes || '',
        }
      : EMPTY_FORM
  );
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    const trimmedTitle = formData.title.trim();

    if (!trimmedTitle) {
      nextErrors.title = 'Judul tugas wajib diisi.';
    } else if (trimmedTitle.length < 3) {
      nextErrors.title = 'Judul tugas minimal 3 karakter.';
    }

    if (!formData.subject) {
      nextErrors.subject = 'Pilih salah satu mata pelajaran.';
    }

    if (!formData.dueDate) {
      nextErrors.dueDate = 'Tanggal tenggat wajib diisi.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      ...formData,
      title: formData.title.trim(),
      notes: formData.notes.trim(),
    });

    if (!initialTask) {
      setFormData(EMPTY_FORM);
    }
  };

  const isEditing = Boolean(initialTask);

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            {isEditing ? 'Edit Tugas Belajar' : 'Tambah Tugas Baru'}
          </h2>
          <p className="text-xs text-slate-500">
            {isEditing
              ? 'Perbarui data tugas lalu klik Simpan Perubahan.'
              : 'Isi kolom bertanda * untuk menambahkan ke daftar.'}
          </p>
        </div>
        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <X className="h-3.5 w-3.5" />
            Batal
          </button>
        )}
      </div>

      <div>
        <label htmlFor="task-title" className="block text-sm font-medium text-slate-700">
          Judul Tugas <span className="text-rose-600">*</span>
        </label>
        <input
          id="task-title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="Contoh: Latihan Soal Integral"
          className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
            errors.title
              ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
              : 'border-slate-300 focus:border-blue-500 focus:ring-blue-500/20'
          }`}
        />
        {errors.title && (
          <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
            <AlertCircle className="h-3.5 w-3.5" />
            {errors.title}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="task-subject" className="block text-sm font-medium text-slate-700">
            Mata Pelajaran <span className="text-rose-600">*</span>
          </label>
          <select
            id="task-subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            {SUBJECT_OPTIONS.map((subj) => (
              <option key={subj} value={subj}>
                {subj}
              </option>
            ))}
          </select>
          {errors.subject && (
            <p className="mt-1 text-xs font-medium text-rose-600">{errors.subject}</p>
          )}
        </div>

        <div>
          <label htmlFor="task-dueDate" className="block text-sm font-medium text-slate-700">
            Tenggat Waktu <span className="text-rose-600">*</span>
          </label>
          <input
            id="task-dueDate"
            name="dueDate"
            type="date"
            value={formData.dueDate}
            onChange={handleChange}
            className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
              errors.dueDate
                ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                : 'border-slate-300 focus:border-blue-500 focus:ring-blue-500/20'
            }`}
          />
          {errors.dueDate && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.dueDate}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="task-notes" className="block text-sm font-medium text-slate-700">
          Catatan Belajar (Opsional)
        </label>
        <textarea
          id="task-notes"
          name="notes"
          rows={3}
          value={formData.notes}
          onChange={handleChange}
          placeholder="Tulis detail halaman, link materi, atau hal yang perlu diingat..."
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      <div className="flex flex-wrap items-center gap-5 pt-1">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            name="isPriority"
            checked={formData.isPriority}
            onChange={handleChange}
            className="h-4 w-4 rounded border-slate-300 text-amber-500 focus:ring-amber-500"
          />
          <span>Tandai sebagai Prioritas Tinggi</span>
        </label>

        {isEditing && (
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              name="completed"
              checked={formData.completed}
              onChange={handleChange}
              className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span>Sudah Selesai</span>
          </label>
        )}
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Batal
          </button>
        )}
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700"
        >
          <Save className="h-4 w-4" />
          {isEditing ? 'Simpan Perubahan' : 'Tambah Tugas'}
        </button>
      </div>
    </form>
  );
}
