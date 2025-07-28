import { useAuth } from '../../hooks/useAuth';
import { Navigate } from 'react-router-dom';

export const PublicRoute = ({ children, redirectTo = '/' }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <div>Loading...</div>;
  if (isAuthenticated) return <Navigate to={redirectTo} replace />;

  return children;
};
