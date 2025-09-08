'use client';
import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import useLogin from '@/hooks/useLogin';

const AuthSync = () => {
  const { data: session, status } = useSession();
  const loginUser = useLogin();

  useEffect(() => {
    if (status === 'authenticated' && session?.user) {
      // Map NextAuth session to match useLogin hook expectations
      const userData = {
        user: {
          name: session.user.name,
          email: session.user.email,
          image: session.user.image,
          roleCode: 'USER', // Default role, can be customized
          username: session.user.email, // Use email as username for Google login
        },
        accessToken: session.accessToken || 'nextauth-token', // Use actual access token from NextAuth
      };
      
      // Use the same login function as manual login for consistency
      loginUser(userData);
    }
  }, [session, status, loginUser]);

  return null; // This component doesn't render anything
};

export default AuthSync;
