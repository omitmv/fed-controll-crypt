import React from 'react';
import { Typography } from '../../../shared/components';
import AppLayout from '../../../shared/components/Layout/AppLayout';
import MenuCard from '../components/MenuCard';
import { menuItems } from '../data/menuItems';
import styles from './MenuPage.module.css';

const MenuPage: React.FC = () => (
  <AppLayout>
    <div className={styles.page}>
      <div className={styles.header}>
        <Typography variant="overline" color="orange">Navigation</Typography>
        <Typography variant="h1">Menu</Typography>
        <Typography variant="body1" color="secondary">
          Access all features and tools available in the platform.
        </Typography>
      </div>
      <div className={styles.grid}>
        {menuItems.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  </AppLayout>
);

export default MenuPage;
