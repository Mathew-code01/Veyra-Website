'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, CheckCircle2, MailCheck } from 'lucide-react';
import { VeyraLogo } from '@/components/marketing/logo';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { getSupabase } from '@/lib/env';
import { Button } from '@/components/ui/button';

type Status = 'verifying' | 'verified' | 'error';

function parseHashParams(hash: string): URLSearchParams {
  return new URLSearchParams(hash.replace(/^#/, ''));
}

export default function VerifyEmailPage() {
  const [status, setStatus] = useState<Status>('verifying');
  const [message, setMessage] = useState('Verifying your email address…');

  useEffect(() => {
    let active = true;

    const fail = (text: string) => {
      if (!active) return;
      setStatus('error');
      setMessage(text);
    };

    const verify = async () => {
      let client: ReturnType<typeof getSupabase>;
      try {
        client = getSupabase();
      } catch {
        fail('Email verification is not available right now. Please try signing in or contact support.');
        return;
      }

      try {
        const search = new URLSearchParams(window.location.search);
        const hash = parseHashParams(window.location.hash);

        const errorCode = search.get('error_code') || search.get('error');
        const errorDescription = search.get('error_description');
        if (errorCode) {
          fail(
            errorDescription
              ? decodeURIComponent(errorDescription).replace(/\+/g, ' ')
              : 'This verification link is invalid or has expired. Request a new confirmation email and try again.',
          );
          return;
        }

        const code = search.get('code');
        if (code) {
          const { data, error } = await client.auth.exchangeCodeForSession(code);
          if (error || !data.session) {
            fail('This verification link is invalid or has expired. Request a new confirmation email and try again.');
            return;
          }
          if (active) {
            setStatus('verified');
            setMessage('Your email address is verified. Sign in to open VEYRA.');
          }
          return;
        }

        const tokenHash = search.get('token_hash');
        const type = (search.get('type') ?? 'email') as 'signup' | 'email' | 'magiclink';
        if (tokenHash) {
          const { data, error } = await client.auth.verifyOtp({ token_hash: tokenHash, type });
          if (error || !data.session) {
            fail('This verification link is invalid or has expired. Request a new confirmation email and try again.');
            return;
          }
          if (active) {
            setStatus('verified');
            setMessage('Your email address is verified. Sign in to open VEYRA.');
          }
          return;
        }

        const accessToken = hash.get('access_token');
        const refreshToken = hash.get('refresh_token');
        if (accessToken && refreshToken) {
          const { data, error } = await client.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });
          if (error || !data.session) {
            fail('This verification link is invalid or has expired. Request a new confirmation email and try again.');
            return;
          }
          if (active) {
            setStatus('verified');
            setMessage('Your email address is verified. Sign in to open VEYRA.');
          }
          return;
        }

        // Fall back to an already-detected session (for clients that parse the
        // verification redirect automatically).
        const { data, error } = await client.auth.getSession();
        if (!error && data.session) {
          if (active) {
            setStatus('verified');
            setMessage('Your email address is verified. Sign in to open VEYRA.');
          }
          return;
        }

        fail(
          'Open the confirmation link from your email to verify your address. If the link has expired, request a new one.',
        );
      } catch {
        fail('We could not verify your email address right now. Please try again.');
      }
    };

    void verify();
    return () => {
      active = false;
    };
  }, []);

  return (
    <AuthLayout>
      <div className="w-full max-w-md text-center">
        <div className="mb-8 flex items-center justify-center gap-2">
          <VeyraLogo size="md" />
          <span className="text-xl font-bold tracking-tight text-veyra-navy">VEYRA</span>
        </div>

        {status === 'verifying' && (
          <section role="status" className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50">
              <MailCheck className="h-6 w-6 text-veyra-indigo" aria-hidden="true" />
            </div>
            <h1 className="mb-2 text-2xl font-bold text-veyra-navy">Verifying your email</h1>
            <p className="text-sm text-muted-foreground">{message}</p>
          </section>
        )}

        {status === 'verified' && (
          <section role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
              <CheckCircle2 className="h-6 w-6 text-emerald-700" aria-hidden="true" />
            </div>
            <h1 className="mb-2 text-2xl font-bold text-veyra-navy">Email verified</h1>
            <p className="mb-6 text-sm text-emerald-900">{message}</p>
            <Link href="/login?verified=1">
              <Button className="h-11 px-6">Sign in</Button>
            </Link>
          </section>
        )}

        {status === 'error' && (
          <section role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-8">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-100">
              <AlertCircle className="h-6 w-6 text-rose-700" aria-hidden="true" />
            </div>
            <h1 className="mb-2 text-2xl font-bold text-veyra-navy">Verification needs attention</h1>
            <p className="mb-6 text-sm leading-relaxed text-rose-900">{message}</p>
            <div className="flex flex-col gap-2">
              <Link href="/login">
                <Button variant="outline" className="h-11 w-full">Back to sign in</Button>
              </Link>
              <Link href="/register">
                <Button variant="outline" className="h-11 w-full">Create a new account</Button>
              </Link>
            </div>
          </section>
        )}
      </div>
    </AuthLayout>
  );
}
