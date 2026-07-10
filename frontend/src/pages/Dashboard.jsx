import { useState, useEffect } from 'react';
import axios from '../utils/axios';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import Navbar from '../components/Navbar';
import Spinner from '../components/Spinner';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const { data } = await axios.get('/tasks');
      setTasks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  const handleUpdate = (updatedTask) => {
    setTasks(tasks.map(t => t._id === updatedTask._id ? updatedTask : t));
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter(t => t._id !== id));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div>
      <Navbar />
      <div className={styles.container}>
        <div className={styles.header}>
  <div>
    <h1>My Tasks</h1>
    <p className={styles.stats}>
      {completedCount} of {tasks.length} tasks completed
    </p>
    {tasks.length > 0 && (
      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${(completedCount / tasks.length) * 100}%` }}
        />
      </div>
    )}
  </div>
          <div className={styles.filters}>
            {['all', 'active', 'completed'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`${styles.filterBtn} ${filter === f ? styles.active : ''}`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <TaskForm onAdd={handleAdd} />

        {loading ? (
          <Spinner message="Loading your tasks..." />
        ) : filteredTasks.length === 0 ? (
          <div className={styles.empty}>
            <p>🎯 No tasks found.</p>
            <span>Add a task above to get started!</span>
          </div>
        ) : (
          <div className={styles.grid}>
            {filteredTasks.map(task => (
              <TaskCard
                key={task._id}
                task={task}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;