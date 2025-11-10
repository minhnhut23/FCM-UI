// src/routes/index.jsx
import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { adminRoutes } from './Admin';
import { studentRoutes } from './Student';

const AuthCallback = lazy(() => import('../pages/AuthCallback'));

export const router = createBrowserRouter([
  {
    path: '/auth/callback',
    element: <AuthCallback />,
  },
  studentRoutes,
  adminRoutes,
]);
