import { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from './useAuth';

export const useAuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { handleAuthCallback } = useAuth();

  useEffect(() => {
    const token = searchParams.get('token');
    const user = searchParams.get('user');
    const error = searchParams.get('error');

    if (error) {
      console.error('Authentication failed:', error);
      navigate('/login?error=' + encodeURIComponent(error));
      return;
    }

    if (token && user) {
      try {
        const userData = JSON.parse(decodeURIComponent(user));
        handleAuthCallback(userData, token);
        navigate('/');
      } catch (error) {
        console.error('Failed to parse user data:', error);
        navigate('/login?error=invalid_data');
      }
    }
  }, [searchParams, navigate, handleAuthCallback]);
};
