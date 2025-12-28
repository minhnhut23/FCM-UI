// src/routes/index.jsx
import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router';
import { adminRoutes } from './Admin';
import { studentRoutes } from './Student';

const AuthCallback = lazy(() => import('../pages/AuthCallback'));

export const router = createBrowserRouter([
  {
    path: '/auth/callback',
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <AuthCallback />
      </Suspense>
    ),
  },
  studentRoutes,
  adminRoutes,
]);
