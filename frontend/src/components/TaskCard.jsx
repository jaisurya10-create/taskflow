import styles from './TaskCard.module.css';
import axios from '../utils/axios';

const TaskCard = ({ task, onUpdate, onDelete }) => {

  const handleToggle = async () => {
    try {
      const { data } = await axios.put(`/tasks/${task._id}`, {
        completed: !task.completed
      });
      onUpdate(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
  if (!window.confirm('Delete this task?')) return;
  try {
    await axios.delete(`/tasks/${task._id}`);
    onDelete(task._id);
  } catch (err) {
    console.error(err);
  }
};

  return (
    <div className={`${styles.card} ${task.completed ? styles.completed : ''}`}>
      <div className={styles.top}>
        <span className={`${styles.priority} ${styles[task.priority]}`}>
          {task.priority}
        </span>
        <button onClick={handleDelete} className={styles.deleteBtn}>✕</button>
      </div>

      <h3 className={styles.title}>{task.title}</h3>

      {task.description && (
        <p className={styles.description}>{task.description}</p>
      )}

      <div className={styles.bottom}>
        <label className={styles.checkLabel}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={handleToggle}
          />
          <span>{task.completed ? 'Completed' : 'Mark complete'}</span>
        </label>
      </div>
    </div>
  );
};

export default TaskCard;