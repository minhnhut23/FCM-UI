import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { useAuth } from './useAuth';

export const useAuthCallback = () => {
  const [searchParams, _] = useSearchParams();
  const navigate = useNavigate();
  const { handleAuthCallback } = useAuth();

  useEffect(() => {
    const token = searchParams.get('token');
    const error = searchParams.get('error');

    async function handleToken() {
      if (token) {
        try {
          await handleAuthCallback(token);
          navigate('/');
        } catch (error) {
          console.error(
            'Failed to parse user data:',
            error?.message || error?.toString() || 'Unknown error'
          );
          navigate('/?error=invalid_data');
        }
      }
    }

    if (error) {
      console.error('Authentication failed:', error);
      navigate('/?error=' + encodeURIComponent(error));
      return;
    }

    handleToken();
  }, [searchParams, navigate, handleAuthCallback]);
};
