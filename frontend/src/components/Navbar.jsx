import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className={styles.navbar}>
      <Link to="/dashboard" className={styles.logo}>
        ✅ TaskFlow
      </Link>

      {user && (
        <div className={styles.right}>
          <span className={styles.welcome}>Hi, {user.name}!</span>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;