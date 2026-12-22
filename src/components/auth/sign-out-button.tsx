'use client';

import { LogOut } from 'lucide-react';
import { useAuth } from '@/components/auth/auth-provider';

export function SignOutButton({ className = '' }: { className?: string }) {
  const { logout } = useAuth();

  return (
    <button
      type="button"
      onClick={() => logout()}
      className={`inline-flex min-h-9 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${className}`}
    >
      <LogOut aria-hidden="true" className="h-3.5 w-3.5" />
      Sign out
    </button>
  );
}
