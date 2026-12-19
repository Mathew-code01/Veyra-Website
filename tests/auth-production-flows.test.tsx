import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const mocks = vi.hoisted(() => ({
  oauthStartAction: vi.fn(),
  passwordRecoveryAction: vi.fn(),
  loginAction: vi.fn(),
  useAuth: vi.fn(),
  getSupabase: vi.fn(),
  usePathname: vi.fn(() => '/'),
}));

vi.mock('@/app/(auth)/actions', () => ({
  oauthStartAction: mocks.oauthStartAction,
  passwordRecoveryAction: mocks.passwordRecoveryAction,
  loginAction: mocks.loginAction,
  logoutAction: vi.fn(),
  refreshSessionAction: vi.fn(),
}));
vi.mock('@/components/auth/auth-provider', () => ({
  useAuth: mocks.useAuth,
}));
vi.mock('@/lib/env', () => ({
  getSupabase: mocks.getSupabase,
  apiBaseUrl: 'http://localhost:4000/api/v1',
  appUrl: 'http://localhost:5173',
}));
vi.mock('next/navigation', () => ({
  usePathname: mocks.usePathname,
  useRouter: () => ({ push: vi.fn() }),
}));

import { OAuthButtons } from '@/components/auth/OAuthButtons';
import ForgotPasswordPage from '@/app/(auth)/forgot-password/page';
import ResetPasswordPage from '@/app/(auth)/reset-password/page';
import VerifyEmailPage from '@/app/auth/verify-email/page';
import { Header } from '@/components/layout/header';

function mockCsrfFetch(token = 'fresh-csrf-token') {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => ({
      ok: true,
      json: async () => ({ token }),
    })),
  );
}

describe('production auth flows', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.history.replaceState({}, '', '/');
    mockCsrfFetch();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('fetches a fresh single-use CSRF token before starting OAuth', async () => {
    mocks.useAuth.mockReturnValue({
      client: {
        getOAuthProviders: vi.fn(async () => ({
          providers: [
            { provider: 'google', configured: true },
            { provider: 'github', configured: true },
          ],
        })),
      },
      session: null,
      isLoading: false,
      logout: vi.fn(),
    });
    mocks.oauthStartAction.mockResolvedValue(null);

    const user = userEvent.setup();
    render(<OAuthButtons redirectTo="/dashboard" />);

    const googleButton = await screen.findByRole('button', {
      name: /Continue with Google/i,
    });
    expect(
      screen.getByRole('button', { name: /Continue with GitHub/i }),
    ).toBeInTheDocument();

    await user.click(googleButton);

    await waitFor(() => expect(mocks.oauthStartAction).toHaveBeenCalledTimes(1));
    const submitted = mocks.oauthStartAction.mock.calls[0]![0] as FormData;
    expect(submitted.get('provider')).toBe('google');
    expect(submitted.get('redirectTo')).toBe('/dashboard');
    expect(submitted.get('csrfToken')).toBe('fresh-csrf-token');
  });

  it('includes the CSRF token when requesting a password recovery email', async () => {
    mocks.passwordRecoveryAction.mockResolvedValue({
      success: true,
      message: 'If an account exists, a recovery link has been sent.',
    });

    const user = userEvent.setup();
    render(<ForgotPasswordPage />);

    await waitFor(() => {
      const input = document.querySelector(
        'input[name="csrfToken"]',
      ) as HTMLInputElement | null;
      expect(input?.value).toBe('fresh-csrf-token');
    });

    await user.type(screen.getByLabelText(/Email address/i), 'person@example.com');
    await user.click(screen.getByRole('button', { name: /Send reset instructions/i }));

    await waitFor(() =>
      expect(mocks.passwordRecoveryAction).toHaveBeenCalledTimes(1),
    );
    const submitted = mocks.passwordRecoveryAction.mock.calls[0]![0] as FormData;
    expect(submitted.get('email')).toBe('person@example.com');
    expect(submitted.get('csrfToken')).toBe('fresh-csrf-token');
  });

  it('exchanges the PKCE recovery code before enabling the reset form', async () => {
    const exchangeCodeForSession = vi.fn(async () => ({
      data: { session: { access_token: 'recovery-access' } },
      error: null,
    }));
    mocks.getSupabase.mockReturnValue({
      auth: { exchangeCodeForSession, getSession: vi.fn() },
    });
    window.history.replaceState({}, '', '/reset-password?code=recovery-code');

    render(<ResetPasswordPage />);

    await waitFor(() =>
      expect(exchangeCodeForSession).toHaveBeenCalledWith('recovery-code'),
    );
    expect(await screen.findByLabelText(/^New password$/i)).toBeInTheDocument();
  });

  it('restores an implicit recovery session from the URL fragment', async () => {
    const setSession = vi.fn(async () => ({
      data: { session: { access_token: 'recovery-access' } },
      error: null,
    }));
    mocks.getSupabase.mockReturnValue({
      auth: { exchangeCodeForSession: vi.fn(), getSession: vi.fn(), setSession },
    });
    window.history.replaceState(
      {},
      '',
      '/reset-password#access_token=hash-access&refresh_token=hash-refresh&type=recovery',
    );

    render(<ResetPasswordPage />);

    await waitFor(() =>
      expect(setSession).toHaveBeenCalledWith({
        access_token: 'hash-access',
        refresh_token: 'hash-refresh',
      }),
    );
    expect(await screen.findByLabelText(/^New password$/i)).toBeInTheDocument();
  });

  it('shows a friendly expired-link message when exchange fails', async () => {
    const exchangeCodeForSession = vi.fn(async () => ({
      data: { session: null },
      error: { message: 'invalid flow state' },
    }));
    mocks.getSupabase.mockReturnValue({
      auth: { exchangeCodeForSession, getSession: vi.fn() },
    });
    window.history.replaceState({}, '', '/reset-password?code=expired-code');

    render(<ResetPasswordPage />);

    expect(
      await screen.findByText(/This password reset link is invalid or expired/i),
    ).toBeInTheDocument();
    expect(screen.queryByText(/invalid flow state/i)).not.toBeInTheDocument();
  });

  it('verifies an email confirmation code and offers sign in', async () => {
    const exchangeCodeForSession = vi.fn(async () => ({
      data: { session: { access_token: 'verified-access' } },
      error: null,
    }));
    mocks.getSupabase.mockReturnValue({
      auth: { exchangeCodeForSession, getSession: vi.fn() },
    });
    window.history.replaceState({}, '', '/auth/verify-email?code=verify-code');

    render(<VerifyEmailPage />);

    expect(await screen.findByText('Email verified')).toBeInTheDocument();
    expect(exchangeCodeForSession).toHaveBeenCalledWith('verify-code');
    expect(screen.getByRole('link', { name: /Continue to sign in/i })).toHaveAttribute('href', '/login?verified=1');
  });

  it('shows a distinct expired state for an expired verification link', async () => {
    mocks.getSupabase.mockReturnValue({
      auth: { exchangeCodeForSession: vi.fn(), getSession: vi.fn() },
    });
    window.history.replaceState({}, '', '/auth/verify-email?error_code=otp_expired');

    render(<VerifyEmailPage />);

    expect(await screen.findByText('This verification link has expired')).toBeInTheDocument();
  });

  it('does not mark an unrelated existing session as a verified email', async () => {
    mocks.getSupabase.mockReturnValue({
      auth: {
        exchangeCodeForSession: vi.fn(),
        getSession: vi.fn(async () => ({
          data: { session: { user: { id: 'other', email_confirmed_at: null } } },
          error: null,
        })),
      },
    });
    window.history.replaceState({}, '', '/auth/verify-email');

    render(<VerifyEmailPage />);

    expect(await screen.findByText('This verification link is not valid')).toBeInTheDocument();
    expect(screen.queryByText('Email verified')).not.toBeInTheDocument();
  });

  it('shows authenticated desktop navigation and account context', () => {
    mocks.useAuth.mockReturnValue({
      client: null,
      session: {
        accessToken: 'token',
        refreshToken: null,
        user: {
          id: 'user-1',
          email: 'signed-in@example.com',
          emailConfirmed: true,
        },
        expiresIn: 3600,
      },
      isLoading: false,
      logout: vi.fn(),
    });

    render(<Header />);

    const openLinks = screen.getAllByRole('link', { name: /Open VEYRA/i });
    expect(openLinks.some((link) => link.getAttribute('href') === '/dashboard')).toBe(true);
    expect(
      screen.getByRole('button', {
        name: /Open account menu for signed-in@example.com/i,
      }),
    ).toBeInTheDocument();
  });
});
