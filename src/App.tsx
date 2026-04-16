import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './shared/contexts/AuthContext';
import AppRoutes from './routes/AppRoutes';
import './styles/global.css';

const App: React.FC = () => (
  <BrowserRouter>
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  </BrowserRouter>
);

export default App;
