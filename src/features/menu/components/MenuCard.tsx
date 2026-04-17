import React from 'react';
import { Link } from 'react-router-dom';
import { Typography } from '../../../shared/components';
import { MenuItem } from '../types/menu.types';
import styles from './MenuCard.module.css';

interface MenuCardProps {
  item: MenuItem;
}

const MenuCard: React.FC<MenuCardProps> = ({ item }) => (
  <Link to={item.path} className={styles.card}>
    <div className={styles.iconWrapper}>
      <span className={styles.icon}>{item.icon}</span>
    </div>
    <div className={styles.content}>
      <div className={styles.titleRow}>
        <Typography variant="h4">{item.title}</Typography>
        {item.badge && <span className={styles.badge}>{item.badge}</span>}
      </div>
      <Typography variant="body2" color="secondary">{item.description}</Typography>
    </div>
    <span className={styles.arrow}>→</span>
  </Link>
);

export default MenuCard;
