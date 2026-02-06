'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface RoleGuardProps {
  allowedRoles: string[]; // e.g., ['ADMIN']
  children: React.ReactNode;
}

export default function RoleGuard({ allowedRoles, children }: RoleGuardProps) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    try {
      const userStr = localStorage.getItem('user') || sessionStorage.getItem('user');
      if (!userStr) {
        router.replace('/auth/login'); // redirect if no user logged in
        return;
      }

      const user = JSON.parse(userStr);
      const role = (user.role || '').toString().toUpperCase();

      if (!allowedRoles.includes(role)) {
        router.replace('/unauthorized'); // redirect if role not allowed
        return;
      }

      setAuthorized(true); // user is allowed
    } catch (err) {
      console.error('RoleGuard error:', err);
      router.replace('/unauthorized');
    }
  }, [router, allowedRoles]);

  if (!authorized) return null; // or a loading spinner

  return <>{children}</>;
}
