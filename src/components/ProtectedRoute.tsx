'use client';
import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { roleRestrictions, userRedirects } from '@/config/path';
import { APP_URL } from '@/config/constant';

const ProtectedRoute = (WrappedComponent: any) => {
  const ProtectedRouteComponent = (props: any) => {
    const router = useRouter();
    const pathname = usePathname();
    const [previousPath, setPreviousPath] = useState<any>([]);
    const { isAuthenticated, user } = useSelector(
      (state: RootState) => state.auth
    );
    useEffect(() => {
      setPreviousPath((prev: any) => [...prev, pathname]);
    }, [pathname]);
    useEffect(() => {
      console.log('ProtectedRoute - isAuthenticated:', isAuthenticated, 'user:', user, 'pathname:', pathname);
      if (!isAuthenticated) {
        console.log('Not authenticated, redirecting to:', APP_URL.DEFAULT_APP_PATH);
        router.push(APP_URL.DEFAULT_APP_PATH);
      } else if (user && user.roleCode) {
        const userRoleCode = user.roleCode;
        const restrictedUrls = roleRestrictions[userRoleCode] || [];
        if (restrictedUrls.length > 0 && restrictedUrls.some((route: any) => pathname.startsWith(route))) {
          const redirectTarget = userRedirects[userRoleCode] || APP_URL.DASHBOARD;
          console.log('Restricted path for role:', userRoleCode, 'Redirecting to:', redirectTarget);
          router.replace(redirectTarget);
        }
      }


    }, [isAuthenticated, user, router, pathname, previousPath]);

    return isAuthenticated ? <WrappedComponent {...props} /> : null;
  };
  return ProtectedRouteComponent;
};

export default ProtectedRoute;