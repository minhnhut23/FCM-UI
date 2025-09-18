import { lazy, useEffect } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { useAuth } from './hooks/useAuth';

const Home = lazy(() => import('./pages/Home.jsx'));
const AuthCallback = lazy(() => import('./pages/AuthCallback'));
const Explore = lazy(() => import('./pages/Explore'));
const ClubPage = lazy(() => import('./pages/ClubPage'));
const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/auth/callback',
    element: <AuthCallback />,
  },
  {
    path: '/explore',
    element: <Explore />,
  },
  {
    path: '/explore/clbpage', // sẽ chỉnh thành id của clb
    element: <ClubPage />,
  },
]);

export default function App() {
  const { token, refetchUser } = useAuth();

  useEffect(() => {
    if (token) {
      refetchUser();
    }
  }, [token, refetchUser]);

  return <RouterProvider router={router} />;
}
