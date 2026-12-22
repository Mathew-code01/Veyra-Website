import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { VeyraPlatformClient } from '@/services/platform/client';
import { apiBaseUrl, appUrl } from '@/lib/env';
import {
  clearOAuthRedirectCookie,
  clearOAuthStateCookie,
  clearOAuthVerifierCookie,
  readOAuthVerifierCookie,
  writeTokenCookies,
} from '@/services/platform/auth';
import { isTrustedRedirect } from '@/lib/security/redirects';

/**
 * Complete the OAuth exchange in a Route Handler rather than a Server
 * Component. Next.js only permits cookie mutation in a Route Handler or
 * Server Action; doing it from the old callback page caused every callback
 * request to fail with a production 500 before the redirect was returned.
 */
export async function GET(request: Request) {
  const cookieStore = await cookies();
  const url = new URL(request.url);
  const provider = url.searchParams.get('provider') ?? '';
  const code = url.searchParams.get('code') ?? '';
  const state = url.searchParams.get('state') ?? '';
  const error = url.searchParams.get('error') ?? '';
  const errorDescription = url.searchParams.get('error_description') ?? '';

  if (error) {
    clearOAuthCookies(cookieStore);
    return redirectToLogin(errorDescription || error);
  }

  const expectedState = cookieStore.get('veyra_oauth_state')?.value;
  const requestedRedirect = cookieStore.get('veyra_oauth_redirect')?.value;
  const destination = isTrustedRedirect(requestedRedirect) ? requestedRedirect! : '/dashboard';
  const codeVerifier = readOAuthVerifierCookie(cookieStore);
  clearOAuthCookies(cookieStore);

  if (
    (provider !== 'google' && provider !== 'github') ||
    !code ||
    !state ||
    !expectedState ||
    state !== expectedState ||
    !codeVerifier
  ) {
    return redirectToLogin('invalid_oauth_response');
  }

  try {
    const client = new VeyraPlatformClient({ baseUrl: apiBaseUrl, getToken: () => null });
    const result = await client.oauthCallback({
      provider: provider as 'google' | 'github',
      code,
      state,
      codeVerifier,
    });
    writeTokenCookies(cookieStore, result.accessToken, result.refreshToken, result.expiresIn);
    return NextResponse.redirect(new URL(destination, appUrl));
  } catch {
    return redirectToLogin('oauth_callback_failed');
  }
}

function clearOAuthCookies(cookieStore: Awaited<ReturnType<typeof cookies>>) {
  clearOAuthStateCookie(cookieStore);
  clearOAuthVerifierCookie(cookieStore);
  clearOAuthRedirectCookie(cookieStore);
}

function redirectToLogin(error: string) {
  return NextResponse.redirect(new URL(`/login?error=${encodeURIComponent(error)}`, appUrl));
}
