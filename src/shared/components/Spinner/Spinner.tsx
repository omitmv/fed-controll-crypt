import React from 'react';
import styles from './Spinner.module.css';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'white';
}

const Spinner: React.FC<SpinnerProps> = ({ size = 'md', color = 'primary' }) => (
  <div className={`${styles.spinner} ${styles[size]} ${styles[color]}`} role="status" aria-label="Loading" />
);

export default Spinner;
