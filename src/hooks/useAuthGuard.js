import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from './useAuth';

export const useAuthGuard = (redirectTo = '/login') => {
  const { isAuthenticated, isLoading, token } = useAuth();
  // const navigate = useNavigate();

  // useEffect(() => {
  //   if (!token) {
  //     navigate(redirectTo);
  //     return;
  //   }

  //   if (!isLoading && !isAuthenticated && token) {
  //     navigate(redirectTo);
  //   }
  // }, [isAuthenticated, isLoading, token, navigate, redirectTo]);

  return { isAuthenticated, isLoading };
};
