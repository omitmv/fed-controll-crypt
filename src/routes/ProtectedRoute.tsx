import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthContext } from '../shared/contexts/AuthContext';
import { ROUTES } from '../config/routes';

const ProtectedRoute = () => {
  const { isAuthenticated } = useAuthContext();
  return isAuthenticated ? <Outlet /> : <Navigate to={ROUTES.LOGIN} replace />;
};

export default ProtectedRoute;
