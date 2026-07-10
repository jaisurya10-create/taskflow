import styles from './Spinner.module.css';

const Spinner = ({ message = 'Loading...' }) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.spinner}></div>
      <p className={styles.message}>{message}</p>
    </div>
  );
};

export default Spinner;