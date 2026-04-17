import { MenuItem } from '../types/menu.types';

export const menuItems: MenuItem[] = [
  {
    id: 'dashboard',
    icon: '📊',
    title: 'Dashboard',
    description: 'Overview of your portfolio performance and metrics.',
    path: '/',
  },
  {
    id: 'portfolio',
    icon: '💼',
    title: 'Portfolio',
    description: 'Manage and track all your crypto assets.',
    path: '/portfolio',
    badge: 'Soon',
  },
  {
    id: 'trading',
    icon: '📈',
    title: 'Trading',
    description: 'Buy, sell, and trade cryptocurrency pairs.',
    path: '/trading',
    badge: 'Soon',
  },
  {
    id: 'analytics',
    icon: '🔍',
    title: 'Analytics',
    description: 'Deep dive into market trends and analysis.',
    path: '/analytics',
    badge: 'Soon',
  },
  {
    id: 'settings',
    icon: '⚙️',
    title: 'Settings',
    description: 'Configure your account, security, and preferences.',
    path: '/settings',
    badge: 'Soon',
  },
  {
    id: 'support',
    icon: '💬',
    title: 'Support',
    description: 'Get help from our team or explore documentation.',
    path: '/support',
  },
];
