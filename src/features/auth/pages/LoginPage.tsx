import React from 'react';
import { Typography } from '../../../shared/components';
import { APP_NAME } from '../../../config/constants';
import LoginForm from '../components/LoginForm';
import styles from './LoginPage.module.css';

const LoginPage: React.FC = () => (
  <div className={styles.page}>
    <div className={styles.background}>
      <div className={styles.backgroundOrb1} />
      <div className={styles.backgroundOrb2} />
    </div>
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.logoIcon}>⬡</div>
        <Typography variant="h2" color="orange">
          {APP_NAME}
        </Typography>
        <Typography variant="body2" color="secondary">
          Sign in to your account to continue
        </Typography>
      </div>
      <LoginForm />
      <div className={styles.footer}>
        <Typography variant="caption" color="muted">
          Secure authentication powered by JWT
        </Typography>
      </div>
    </div>
  </div>
);

export default LoginPage;
