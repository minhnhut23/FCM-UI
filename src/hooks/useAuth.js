import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { clearAuth, setToken, setUser } from '../slices/authSlice';
import { authService } from '../services/authService';
import { useAppDispatch, useAppSelector } from './useRedux';

export const authKeys = {
  all: ['auth'],
  user: () => [...authKeys.all, 'user'],
};

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const { token, isAuthenticated } = useAppSelector((state) => state.auth);

  const {
    data: user,
    isLoading,
    error,
    refetch: refetchUser,
  } = useQuery({
    queryKey: authKeys.user(),
    queryFn: authService.getCurrentUser,
    enabled: !!token && isAuthenticated,
    staleTime: 5 * 60 * 1000,
    retry: (failureCount, error) => {
      if (error?.response?.status === 401) return false;
      return failureCount < 2;
    },
    onSuccess: (userData) => {
      dispatch(setUser({ user: userData }));
      dispatch(setToken({ token: token }));
    },
    onError: (error) => {
      if (error?.response?.status === 401) {
        dispatch(clearAuth());
        queryClient.clear();
      }
    },
  });

  const logoutMutation = useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      dispatch(clearAuth());
      queryClient.clear();
    },
    onError: (error) => {
      console.error('Logout failed:', error);
      // Force clear anyway
      dispatch(clearAuth());
      queryClient.clear();
    },
  });

  const refreshMutation = useMutation({
    mutationFn: authService.refreshToken,
    onSuccess: (data) => {
      dispatch(setToken({ token: data.token }));
      dispatch(setUser({ user: data.user }));
      queryClient.invalidateQueries({ queryKey: authKeys.user() });
    },
    onError: () => {
      dispatch(clearAuth());
      queryClient.clear();
    },
  });

  const login = () => {
    authService.loginWithGoogle();
  };

  const logout = () => {
    logoutMutation.mutate();
  };

  const handleAuthCallback = async (newToken) => {
    dispatch(setToken({ token: newToken }));
    const userData = await authService.getCurrentUser();
    dispatch(setUser({ user: userData }));
    queryClient.setQueryData(authKeys.user(), userData);
  };

  const refreshToken = () => {
    refreshMutation.mutate();
  };

  return {
    user,
    token,
    isAuthenticated,
    isLoading: isLoading || logoutMutation.isLoading,
    error,
    login,
    logout,
    handleAuthCallback,
    refreshToken,
    refetchUser,
    isRefreshing: refreshMutation.isLoading,
  };
};
