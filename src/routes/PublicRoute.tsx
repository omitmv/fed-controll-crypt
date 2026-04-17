import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthContext } from '../shared/contexts/useAuthContext';
import { ROUTES } from '../config/routes';

const PublicRoute = () => {
  const { isAuthenticated } = useAuthContext();
  return !isAuthenticated ? <Outlet /> : <Navigate to={ROUTES.HOME} replace />;
};

export default PublicRoute;
