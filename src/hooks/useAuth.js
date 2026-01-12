// @ts-nocheck
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authService } from '../services/authService';
import { userService } from '../services/userService';
import { clearAuth, setToken, setUser } from '../slices/authSlice';
import { useAppDispatch, useAppSelector } from './useRedux';
// Define the User type
/**
 * @typedef {Object} User
 * @property {string} id - The user's unique ID.
 * @property {string} name - The user's name.
 * @property {string} email - The user's email.
 * @property {string} avatar - The user's avatar URL.
 */

export const authKeys = {
  all: ['auth'],
  user: () => [...authKeys.all, 'user'],
};

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  // @ts-ignore
  const { token, isAuthenticated } = useAppSelector(state => state.auth);
  /** @type {import('react-query').UseQueryResult<User>} */
  const {
    data: user,
    isLoading,
    error,
    refetch: refetchUser,
  } = useQuery({
    queryKey: authKeys.user(),
    queryFn: userService.getCurrentUser,
    enabled: !!token && isAuthenticated,
    staleTime: 5 * 60 * 1000,
    retry: (failureCount, error) => {
      // @ts-ignore
      if (error?.response?.status === 401) return false;
      return failureCount < 2;
    },
    // @ts-ignore
    onSuccess: userData => {
      dispatch(setUser({ user: userData }));
      dispatch(setToken({ token: token }));
    },
    onError: error => {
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
    onError: () => {
      dispatch(clearAuth());
      queryClient.clear();
    },
  });

  const refreshMutation = useMutation({
    mutationFn: authService.refreshToken,
    onSuccess: data => {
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

  const handleAuthCallback = async newToken => {
    dispatch(setToken({ token: newToken }));
    const userData = await userService.getCurrentUser();
    dispatch(setUser({ user: userData }));
    queryClient.setQueryData(authKeys.user(), userData);
  };

  const refreshToken = () => {
    refreshMutation.mutate();
  };
  const userRole = user?.role || 'guest';

  return {
    user,
    token,
    isAuthenticated,
    userRole,
    isAdmin: userRole === 'admin',
    isStudent: userRole === 'student',
    isGuest: userRole === 'guest',
    // @ts-ignore
    isLoading: isLoading || logoutMutation.isLoading,
    error,
    login,
    logout,
    handleAuthCallback,
    refreshToken,
    refetchUser,
    // @ts-ignore
    isRefreshing: refreshMutation.isLoading,
  };
};
