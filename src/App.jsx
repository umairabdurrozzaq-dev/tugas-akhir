import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import { initialTasks } from './data/initialTasks';
import { useLocalStorage } from './hooks/useLocalStorage';
import AboutPage from './pages/AboutPage';
import DashboardPage from './pages/DashboardPage';
import ExplorePage from './pages/ExplorePage';
import ManagePage from './pages/ManagePage';
import NotFoundPage from './pages/NotFoundPage';
import TaskDetailPage from './pages/TaskDetailPage';

const STORAGE_KEY = 'studyflow_tasks_v1';

export default function App() {
  const [tasks, setTasks] = useLocalStorage(STORAGE_KEY, initialTasks);

  const handleAddTask = (newTaskData) => {
    const id =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? `task-${crypto.randomUUID().slice(0, 8)}`
        : `task-${Date.now()}`;

    const newTask = {
      ...newTaskData,
      id,
    };

    setTasks((prev) => [newTask, ...prev]);
  };

  const handleUpdateTask = (id, updatedFields) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updatedFields } : task))
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleToggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleTogglePriority = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, isPriority: !task.isPriority } : task
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <Routes>
          <Route
            path="/"
            element={
              <DashboardPage
                tasks={tasks}
                onAddTask={handleAddTask}
                onToggleComplete={handleToggleComplete}
                onTogglePriority={handleTogglePriority}
              />
            }
          />
          <Route
            path="/explore"
            element={
              <ExplorePage
                tasks={tasks}
                onToggleComplete={handleToggleComplete}
                onTogglePriority={handleTogglePriority}
              />
            }
          />
          <Route
            path="/explore/:id"
            element={
              <TaskDetailPage
                tasks={tasks}
                onToggleComplete={handleToggleComplete}
                onTogglePriority={handleTogglePriority}
                onDeleteTask={handleDeleteTask}
              />
            }
          />
          <Route
            path="/manage"
            element={
              <ManagePage
                tasks={tasks}
                onAddTask={handleAddTask}
                onUpdateTask={handleUpdateTask}
                onDeleteTask={handleDeleteTask}
                onTogglePriority={handleTogglePriority}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}
