import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from '../config/routes';
import ProtectedRoute from './ProtectedRoute';
import PublicRoute from './PublicRoute';
import LoginPage from '../features/auth/pages/LoginPage';
import HomePage from '../features/home/pages/HomePage';
import MenuPage from '../features/menu/pages/MenuPage';

const AppRoutes = () => (
  <Routes>
    <Route element={<PublicRoute />}>
      <Route path={ROUTES.LOGIN} element={<LoginPage />} />
    </Route>
    <Route element={<ProtectedRoute />}>
      <Route path={ROUTES.HOME} element={<HomePage />} />
      <Route path={ROUTES.MENU} element={<MenuPage />} />
    </Route>
    <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
  </Routes>
);

export default AppRoutes;
