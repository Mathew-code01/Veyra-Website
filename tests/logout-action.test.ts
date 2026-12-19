import { beforeEach, describe, expect, it, vi } from 'vitest';
import { VeyraPlatformClient } from '@/services/platform/client';

const { cookieGet, cookieSet, redirectMock, consumeCsrfToken } = vi.hoisted(() => ({
  cookieGet: vi.fn(),
  cookieSet: vi.fn(),
  redirectMock: vi.fn((url: string) => {
    throw new Error(`NEXT_REDIRECT:${url}`);
  }),
  consumeCsrfToken: vi.fn(async () => true),
}));

vi.mock('next/headers', () => ({
  cookies: vi.fn(async () => ({ get: cookieGet, set: cookieSet })),
}));
vi.mock('next/navigation', () => ({
  redirect: (url: string) => redirectMock(url),
}));
vi.mock('@/lib/security/csrf', () => ({ consumeCsrfToken }));

import { logoutAction } from '@/app/(auth)/actions';

describe('logoutAction', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    consumeCsrfToken.mockResolvedValue(true);
    cookieGet.mockImplementation((name: string) =>
      name === 'veyra_access_token' ? { value: 'access-token' } : undefined,
    );
  });

  it('rejects a missing or stale single-use CSRF token without clearing cookies', async () => {
    consumeCsrfToken.mockResolvedValue(false);
    await expect(logoutAction(new FormData())).resolves.toMatchObject({
      error: expect.stringMatching(/security token/i),
    });
    expect(cookieSet).not.toHaveBeenCalled();
    expect(redirectMock).not.toHaveBeenCalled();
  });

  it('revokes the session and clears both auth cookies with a valid CSRF token', async () => {
    const logout = vi
      .spyOn(VeyraPlatformClient.prototype, 'logout')
      .mockResolvedValue({ ok: true, requestId: 'req-1' });
    const form = new FormData();
    form.set('csrfToken', 'fresh-csrf-token');

    await expect(logoutAction(form)).rejects.toThrow('NEXT_REDIRECT:/login');
    expect(consumeCsrfToken).toHaveBeenCalledWith('fresh-csrf-token');
    expect(logout).toHaveBeenCalled();
    expect(cookieSet).toHaveBeenCalledWith(
      'veyra_access_token',
      '',
      expect.objectContaining({ maxAge: 0 }),
    );
    expect(cookieSet).toHaveBeenCalledWith(
      'veyra_refresh_token',
      '',
      expect.objectContaining({ maxAge: 0, httpOnly: true }),
    );
  });
});
