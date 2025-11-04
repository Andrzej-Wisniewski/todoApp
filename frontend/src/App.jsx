import { useEffect, useState } from 'react';
import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { fetchTasks, createTask, updateTask, deleteTask } from './api';
function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadTasks() {
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch {
      setError('Nie udało mi się pobrać zadań.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreate = async (task) => {
    const newTask = await createTask(task);
    setTasks([newTask, ...tasks]);
  };

  const handleToggle = async (id) => {
    const current = tasks.find((t) => t._id === id);
    const updated = await updateTask(id, { completed: !current.completed });
    setTasks(tasks.map((t) => (t._id === id ? updated : t)));
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    setTasks(tasks.filter((t) => t._id !== id));
  };

  return (
    <div className="app">
      <h1>Lista zadań</h1>
      <TaskForm onCreate={handleCreate} />
      {loading ? (
        <p>Ładowanie...</p>
      ) : (
        <TaskList
          tasks={tasks}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      )}
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default App;
