import { useState } from 'react';
import axios from '../utils/axios';
import styles from './TaskForm.module.css';

const TaskForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium'
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    setLoading(true);

    try {
      const { data } = await axios.post('/tasks', formData);
      onAdd(data);
      setFormData({ title: '', description: '', priority: 'medium' });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h3>Add New Task</h3>

      <input
        type="text"
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Task title"
        className={styles.input}
        required
      />

      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Description (optional)"
        className={styles.textarea}
        rows={3}
      />

      <div className={styles.row}>
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          className={styles.select}
        >
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>

        <button type="submit" className={styles.btn} disabled={loading}>
          {loading ? 'Adding...' : '+ Add Task'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;