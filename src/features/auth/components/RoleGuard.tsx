'use client';

import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useEffect } from 'react';

interface RoleGuardProps {
  allowedRoles: string[];
  children: React.ReactNode;
}

export default function RoleGuard({ allowedRoles, children }: RoleGuardProps) {
  const router = useRouter();
  const { user, isLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated || !user) {
      router.replace('/auth/login');
      return;
    }

    const role = (user.role || '').toString().toUpperCase();
    if (!allowedRoles.includes(role)) {
      router.replace('/unauthorized');
    }
  }, [isLoading, isAuthenticated, user, allowedRoles, router]);

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // If redirected, don't show children
  if (!isAuthenticated || !user) return null;

  const role = (user.role || '').toString().toUpperCase();
  if (!allowedRoles.includes(role)) return null;

  return <>{children}</>;
}
