// App.jsx
import { useEffect } from 'react';
import { RouterProvider } from 'react-router';
import { useAuth } from './hooks/useAuth';
import { router } from './routes/Routes';

export default function App() {
  const { token, refetchUser } = useAuth();

  useEffect(() => {
    if (token) {
      refetchUser();
    }
  }, [token, refetchUser]);

  return <RouterProvider router={router} />;
}
