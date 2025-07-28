import { useAuthGuard } from '../../hooks/useAuthGuard';

export const AuthGuard = ({
  children,
  redirectTo = '/login',
  fallback = <div>Checking authentication...</div>,
}) => {
  const { isAuthenticated, isLoading } = useAuthGuard(redirectTo);

  if (isLoading) return fallback;
  if (!isAuthenticated) return null;

  return children;
};
