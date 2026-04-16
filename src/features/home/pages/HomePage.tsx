import React from 'react';
import { Link } from 'react-router-dom';
import { Typography, Card, Button } from '../../../shared/components';
import AppLayout from '../../../shared/components/Layout/AppLayout';
import { useAuthContext } from '../../../shared/contexts/useAuthContext';
import { ROUTES } from '../../../config/routes';
import styles from './HomePage.module.css';

const stats = [
  { label: 'Total Assets', value: '$24,521', change: '+12.5%', up: true },
  { label: 'Active Positions', value: '8', change: '+2', up: true },
  { label: 'P&L Today', value: '+$1,204', change: '+5.2%', up: true },
  { label: 'Portfolio Risk', value: 'Medium', change: '—', up: null },
];

const HomePage: React.FC = () => {
  const { user } = useAuthContext();

  return (
    <AppLayout>
      <div className={styles.page}>
        <div className={styles.welcomeSection}>
          <div>
            <Typography variant="overline" color="orange">Dashboard</Typography>
            <Typography variant="h1">
              Welcome back{user?.name ? `, ${user.name}` : ''}!
            </Typography>
            <Typography variant="body1" color="secondary">
              Here&apos;s an overview of your portfolio performance.
            </Typography>
          </div>
          <Link to={ROUTES.MENU}>
            <Button variant="primary" size="md">
              View Menu →
            </Button>
          </Link>
        </div>

        <div className={styles.statsGrid}>
          {stats.map((stat) => (
            <Card key={stat.label} elevated className={styles.statCard}>
              <Typography variant="overline" color="muted">{stat.label}</Typography>
              <Typography variant="h2" color="orange">{stat.value}</Typography>
              <span className={`${styles.change} ${stat.up === true ? styles.up : stat.up === false ? styles.down : ''}`}>
                {stat.change}
              </span>
            </Card>
          ))}
        </div>

        <div className={styles.contentGrid}>
          <Card className={styles.mainCard} elevated>
            <Typography variant="h3">Portfolio Overview</Typography>
            <Typography variant="body2" color="secondary">
              Manage and monitor your cryptocurrency portfolio in real-time.
            </Typography>
            <div className={styles.placeholder}>
              <span>📊</span>
              <Typography variant="body2" color="muted">
                Connect your portfolio to see live charts
              </Typography>
            </div>
          </Card>
          <div className={styles.sideCards}>
            <Card elevated>
              <Typography variant="h4">Quick Actions</Typography>
              <div className={styles.actions}>
                <Button variant="primary" fullWidth size="sm">Buy Asset</Button>
                <Button variant="outline" fullWidth size="sm">Sell Asset</Button>
                <Button variant="secondary" fullWidth size="sm">Transfer</Button>
              </div>
            </Card>
            <Card elevated>
              <Typography variant="h4">Market Status</Typography>
              <div className={styles.marketList}>
                {['BTC/USD', 'ETH/USD', 'BNB/USD'].map((pair) => (
                  <div key={pair} className={styles.marketItem}>
                    <Typography variant="body2">{pair}</Typography>
                    <span className={styles.up}>+2.4%</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default HomePage;
