'use client';
import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { login } from '@/store/slices/authSlice';

const AuthSync = () => {
  const { data: session, status } = useSession();
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    if (status === 'authenticated' && session?.user) {
      // Map NextAuth session to Redux auth state
      const userData = {
        user: {
          name: session.user.name,
          email: session.user.email,
          image: session.user.image,
          roleCode: 'USER', // Default role, can be customized
        },
        accessToken: session.accessToken || 'nextauth-token', // Use actual access token from NextAuth
      };
      dispatch(login(userData));

      // Force redirect to dashboard after authentication
      router.push('/dashboard');
    }
  }, [session, status, dispatch, router]);

  return null; // This component doesn't render anything
};

export default AuthSync;
