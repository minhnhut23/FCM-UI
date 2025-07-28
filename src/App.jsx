import { useEffect } from 'react';
import { useAuth } from './hooks/useAuth';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { lazy } from 'react';

const Home = lazy(() => import('./pages/Home.jsx'));

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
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
