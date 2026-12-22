import { beforeEach, describe, expect, it, vi } from 'vitest';
import { VeyraPlatformClient } from '@/services/platform/client';

const { getCookie, setCookie } = vi.hoisted(() => ({
  getCookie: vi.fn(),
  setCookie: vi.fn(),
}));

vi.mock('next/headers', () => ({
  cookies: vi.fn(async () => ({ get: getCookie, set: setCookie })),
}));

import { GET } from '@/app/(auth)/callback/route';

describe('OAuth callback route', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getCookie.mockImplementation((name: string) => ({
      veyra_oauth_state: { value: 'state-123' },
      veyra_oauth_verifier: { value: 'pkce-verifier' },
      veyra_oauth_redirect: { value: '/dashboard' },
    }[name]));
  });

  it('validates state, exchanges the PKCE code, stores the session, and redirects', async () => {
    const exchange = vi.spyOn(VeyraPlatformClient.prototype, 'oauthCallback').mockResolvedValue({
      ok: true,
      requestId: 'request-1',
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
      expiresIn: 900,
      user: { id: 'user-1', email: 'user@example.com', emailConfirmed: true, provider: 'google', isNewUser: false },
    });

    const response = await GET(new Request('https://veyra-al.vercel.app/callback?provider=google&code=auth-code&state=state-123'));

    expect(exchange).toHaveBeenCalledWith({
      provider: 'google',
      code: 'auth-code',
      state: 'state-123',
      codeVerifier: 'pkce-verifier',
    });
    expect(setCookie).toHaveBeenCalledWith('veyra_access_token', 'access-token', expect.objectContaining({ maxAge: 900 }));
    expect(response.status).toBe(307);
    expect(response.headers.get('location')).toBe('http://localhost:5173/dashboard');
  });

  it('does not exchange a callback with an invalid OAuth state', async () => {
    const exchange = vi.spyOn(VeyraPlatformClient.prototype, 'oauthCallback');

    const response = await GET(new Request('https://veyra-al.vercel.app/callback?provider=google&code=auth-code&state=wrong-state'));

    expect(exchange).not.toHaveBeenCalled();
    expect(response.headers.get('location')).toContain('/login?error=invalid_oauth_response');
    expect(setCookie).toHaveBeenCalledWith('veyra_oauth_state', '', expect.objectContaining({ maxAge: 0 }));
  });

  it('returns the provider cancellation safely without exchanging a code', async () => {
    const exchange = vi.spyOn(VeyraPlatformClient.prototype, 'oauthCallback');

    const response = await GET(new Request('https://veyra-al.vercel.app/callback?error=access_denied&error_description=User%20cancelled'));

    expect(exchange).not.toHaveBeenCalled();
    expect(response.headers.get('location')).toContain('/login?error=User%20cancelled');
    expect(setCookie).toHaveBeenCalledWith('veyra_oauth_verifier', '', expect.objectContaining({ maxAge: 0 }));
  });
});
