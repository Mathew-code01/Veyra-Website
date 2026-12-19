'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { AlertCircle, CheckCircle2, Download, MailCheck } from 'lucide-react';
import { VeyraLogo } from '@/components/marketing/logo';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { getSupabase } from '@/lib/env';
import { Button } from '@/components/ui/button';

type Status = 'verifying' | 'verified' | 'expired' | 'used' | 'invalid';

function parseHashParams(hash: string): URLSearchParams {
  return new URLSearchParams(hash.replace(/^#/, ''));
}

const COPY: Record<Exclude<Status, 'verifying' | 'verified'>, { title: string; message: string }> = {
  expired: {
    title: 'This verification link has expired',
    message: 'Verification links are time-limited. Request a new confirmation email and open the newest link.',
  },
  used: {
    title: 'This email may already be verified',
    message: 'This verification link has already been used. Try signing in. If your email is not verified yet, request a new link.',
  },
  invalid: {
    title: 'This verification link is not valid',
    message: 'The link is incomplete or could not be recognised. Open the newest confirmation link from your inbox, or request a new one.',
  },
};

function ResendVerification() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function resend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setState('error');
      return;
    }
    setState('sending');
    try {
      const client = getSupabase();
      const { error } = await client.auth.resend({
        type: 'signup',
        email: trimmed,
        options: { emailRedirectTo: `${window.location.origin}/auth/verify-email` },
      });
      if (error && !/rate|already|confirm/i.test(error.message)) {
        setState('error');
        return;
      }
      setState('sent');
    } catch {
      setState('error');
    }
  }

  return (
    <form onSubmit={(event) => void resend(event)} className="mt-5 space-y-2 text-left">
      <label htmlFor="resend-email" className="block text-xs font-medium text-slate-700">
        Need a new confirmation email? Enter your email address.
      </label>
      <div className="flex gap-2">
        <input
          id="resend-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="input h-11 min-w-0 flex-1"
        />
        <Button type="submit" variant="outline" className="h-11 shrink-0 px-4" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Resend'}
        </Button>
      </div>
      {state === 'sent' && (
        <p role="status" className="text-xs leading-5 text-emerald-800">
          If that address still needs verification, a new confirmation email has been sent. Check your spam folder too.
        </p>
      )}
      {state === 'error' && (
        <p role="alert" className="text-xs leading-5 text-rose-800">
          We could not resend the email. Check the address and try again in a few minutes.
        </p>
      )}
    </form>
  );
}

export default function VerifyEmailPage() {
  const [status, setStatus] = useState<Status>('verifying');

  useEffect(() => {
    let active = true;

    const fail = (next: Exclude<Status, 'verifying' | 'verified'>) => {
      if (active) setStatus(next);
    };

    const verify = async () => {
      let client: ReturnType<typeof getSupabase>;
      try {
        client = getSupabase();
      } catch {
        fail('invalid');
        return;
      }

      try {
        const search = new URLSearchParams(window.location.search);
        const hash = parseHashParams(window.location.hash);

        const errorCode = (search.get('error_code') || search.get('error') || '').toLowerCase();
        if (errorCode) {
          if (errorCode === 'otp_expired' || errorCode === 'expired') {
            fail('expired');
          } else if (/already|used/.test(errorCode)) {
            fail('used');
          } else {
            fail('invalid');
          }
          return;
        }

        const classifyVerificationError = (message: string | undefined) => {
          const lower = (message ?? '').toLowerCase();
          if (/expired/.test(lower)) return 'expired' as const;
          if (/already|used|confirmed/.test(lower)) return 'used' as const;
          return 'invalid' as const;
        };

        const markVerified = () => {
          if (active) setStatus('verified');
        };

        const code = search.get('code');
        if (code) {
          const { data, error } = await client.auth.exchangeCodeForSession(code);
          if (error || !data.session) {
            fail(classifyVerificationError(error?.message));
            return;
          }
          markVerified();
          return;
        }

        const tokenHash = search.get('token_hash');
        const type = (search.get('type') ?? 'email') as 'signup' | 'email' | 'magiclink';
        if (tokenHash) {
          const { data, error } = await client.auth.verifyOtp({ token_hash: tokenHash, type });
          if (error || !data.session) {
            fail(classifyVerificationError(error?.message));
            return;
          }
          markVerified();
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
            fail(classifyVerificationError(error?.message));
            return;
          }
          markVerified();
          return;
        }

        // Only trust an existing Supabase session if this user's own email is
        // actually confirmed. An unrelated session must not look like a
        // successful verification for the link that was opened.
        const { data, error } = await client.auth.getSession();
        const confirmedAt =
          data.session?.user.email_confirmed_at ?? data.session?.user.confirmed_at ?? null;
        if (!error && data.session && confirmedAt) {
          markVerified();
          return;
        }

        fail('invalid');
      } catch {
        fail('invalid');
      }
    };

    void verify();
    return () => {
      active = false;
    };
  }, []);

  const failure = status !== 'verifying' && status !== 'verified' ? COPY[status] : null;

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
            <p className="text-sm text-muted-foreground">Checking your confirmation link…</p>
          </section>
        )}

        {status === 'verified' && (
          <section role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
              <CheckCircle2 className="h-6 w-6 text-emerald-700" aria-hidden="true" />
            </div>
            <h1 className="mb-2 text-2xl font-bold text-veyra-navy">Email verified</h1>
            <p className="mb-6 text-sm leading-relaxed text-emerald-900">
              Your email address is confirmed. Sign in to your VEYRA account to continue.
            </p>
            <div className="flex flex-col gap-2">
              <Button asChild className="h-11 w-full">
                <Link href="/login?verified=1">Continue to sign in</Link>
              </Button>
              <Button asChild variant="outline" className="h-11 w-full">
                <Link href="/download">
                  <Download className="mr-2 h-4 w-4" aria-hidden="true" />
                  Download VEYRA Desktop
                </Link>
              </Button>
            </div>
            <p className="mt-4 text-xs leading-5 text-emerald-800">
              Opening the download does not start the app automatically. On a phone or tablet, finish signing in
              here, then open this page on your computer to install VEYRA Desktop. If the app cannot be opened,
              sign in to your account here and download it again.
            </p>
          </section>
        )}

        {failure && (
          <section role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-8">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-100">
              <AlertCircle className="h-6 w-6 text-rose-700" aria-hidden="true" />
            </div>
            <h1 className="mb-2 text-2xl font-bold text-veyra-navy">{failure.title}</h1>
            <p className="mb-6 text-sm leading-relaxed text-rose-900">{failure.message}</p>
            <div className="flex flex-col gap-2">
              <Button asChild className="h-11 w-full">
                <Link href="/login">Go to sign in</Link>
              </Button>
            </div>
            <ResendVerification />
          </section>
        )}
      </div>
    </AuthLayout>
  );
}
