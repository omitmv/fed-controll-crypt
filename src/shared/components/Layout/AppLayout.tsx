import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthContext } from '../../contexts/useAuthContext';
import { ROUTES } from '../../../config/routes';
import { APP_NAME } from '../../../config/constants';
import Button from '../Button/Button';
import styles from './AppLayout.module.css';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const { logout, user } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  const navLinks = [
    { path: ROUTES.HOME, label: 'Dashboard' },
    { path: ROUTES.MENU, label: 'Menu' },
  ];

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={`${styles.headerInner} container`}>
          <Link to={ROUTES.HOME} className={styles.logo}>
            <span className={styles.logoIcon}>⬡</span>
            <span className={styles.logoText}>{APP_NAME}</span>
          </Link>
          <nav className={styles.nav}>
            {navLinks.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={`${styles.navLink} ${location.pathname === path ? styles.active : ''}`}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className={styles.headerRight}>
            {user && (
              <span className={styles.userName}>{user.name}</span>
            )}
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
          <button className={styles.menuToggle} aria-label="Toggle menu">
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>
      <main className={styles.main}>
        <div className="container">
          {children}
        </div>
      </main>
      <footer className={styles.footer}>
        <div className="container">
          <span>© 2024 {APP_NAME}. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
};

export default AppLayout;
