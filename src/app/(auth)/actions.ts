'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { VeyraPlatformClient } from '@/services/platform/client';
import { apiBaseUrl, appUrl } from '@/lib/env';
import {
  clearOAuthStateCookie,
  clearTokenCookies,
  writeOAuthStateCookie,
  writeOAuthRedirectCookie,
  writeOAuthVerifierCookie,
  writeTokenCookies,
} from '@/services/platform/auth';
import { isTrustedRedirect } from '@/lib/security/redirects';
import { userFriendlyMessage, normalizeError } from '@/services/platform/errors';
import { consumeCsrfToken } from '@/lib/security/csrf';

function getClient() {
  return new VeyraPlatformClient({
    baseUrl: apiBaseUrl,
    getToken: () => null,
  });
}

export async function loginAction(formData: FormData) {
  const csrfToken = formData.get('csrfToken') as string | null;
  if (!(await consumeCsrfToken(csrfToken))) {
    return { error: 'Invalid or expired security token. Please refresh the page and try again.' };
  }

  const email = (formData.get('email') as string)?.trim();
  const password = formData.get('password') as string;
  const redirectTo = formData.get('redirectTo') as string | null;

  if (!email || !password) {
    return { error: 'Please enter both your email address and password.' };
  }

  const safeRedirect = isTrustedRedirect(redirectTo) ? (redirectTo ?? '/') : '/';

  let result: Awaited<ReturnType<VeyraPlatformClient['login']>>;
  try {
    const client = getClient();
    result = await client.login(email, password);
    writeTokenCookies(await cookies(), result.accessToken, result.refreshToken, result.expiresIn);
  } catch (err: unknown) {
    const normalized = normalizeError(err, "We couldn't sign you in with those details. Check your information and try again.");
    return { error: userFriendlyMessage(normalized) };
  }

  redirect(safeRedirect);
}

export async function registerAction(formData: FormData) {
  const csrfToken = formData.get('csrfToken') as string | null;
  if (!(await consumeCsrfToken(csrfToken))) {
    return { error: 'Invalid or expired security token. Please refresh the page and try again.' };
  }

  const email = (formData.get('email') as string)?.trim();
  const password = formData.get('password') as string;
  const redirectTo = formData.get('redirectTo') as string | null;

  if (!email || !password) {
    return { error: 'Please enter both an email address and a password.' };
  }
  if (password.length < 8) {
    return { error: 'Password must be at least 8 characters.' };
  }

  const safeRedirect = isTrustedRedirect(redirectTo) ? (redirectTo ?? '/') : '/';

  let result: Awaited<ReturnType<VeyraPlatformClient['register']>>;
  try {
    const client = getClient();
    result = await client.register(email, password);
    if (!result.accessToken) {
      // Email confirmation is required by Supabase Auth before sign-in
      return {
        success: true,
        message: 'Your account has been created successfully. Please check your inbox and confirm your email before signing in.',
        needsConfirmation: true,
      };
    }
    writeTokenCookies(await cookies(), result.accessToken, result.refreshToken, result.expiresIn);
  } catch (err: unknown) {
    const normalized = normalizeError(err, 'Unable to create your account. Please check your details and try again.');
    const isExistingUser =
      normalized.code === 'USER_ALREADY_EXISTS' ||
      /already registered|already exists/i.test(normalized.message);
    if (isExistingUser) {
      return {
        error: 'An account may already be associated with this email address. Try signing in instead, or reset your password if you need help accessing your account.',
        code: 'USER_ALREADY_EXISTS',
        email,
      };
    }
    return { error: userFriendlyMessage(normalized), code: normalized.code };
  }

  redirect(safeRedirect);
}

export async function logoutAction(formData?: FormData) {
  const csrfToken = (formData?.get('csrfToken') as string | null) ?? null;
  if (!(await consumeCsrfToken(csrfToken))) {
    return { error: 'Invalid or expired security token. Please refresh the page and try again.' };
  }

  const cookieStore = await cookies();
  const token = cookieStore.get('veyra_access_token')?.value;

  try {
    if (token) {
      const client = new VeyraPlatformClient({
        baseUrl: apiBaseUrl,
        getToken: () => token,
      });
      await client.logout();
    }
  } catch {
    // Ignore logout errors — clear session anyway
  }

  clearTokenCookies(cookieStore);

  redirect('/login');
}

export async function refreshSessionAction() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get('veyra_refresh_token')?.value;

  if (!refreshToken) {
    clearTokenCookies(cookieStore);
    return { ok: false as const };
  }

  try {
    const result = await getClient().refresh(refreshToken);
    writeTokenCookies(cookieStore, result.accessToken, result.refreshToken, result.expiresIn);
    return {
      ok: true as const,
      accessToken: result.accessToken,
      user: result.user,
      expiresIn: result.expiresIn,
    };
  } catch {
    clearTokenCookies(cookieStore);
    return { ok: false as const };
  }
}

export async function passwordRecoveryAction(formData: FormData) {
  const csrfToken = formData.get('csrfToken') as string | null;
  if (!(await consumeCsrfToken(csrfToken))) {
    return {
      success: false,
      error: 'Your request expired. Refresh the page and try again.',
    };
  }

  const email = (formData.get('email') as string | null)?.trim() ?? '';
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: 'Enter a valid email address.' };
  }

  const client = getClient();
  try {
    await client.passwordRecovery(email);
  } catch {
    // Always return success to prevent account enumeration
  }
  return {
    success: true,
    message: 'If an account exists, a recovery link has been sent.',
  };
}

export async function oauthStartAction(formData: FormData) {
  const csrfToken = formData.get('csrfToken') as string | null;
  if (!(await consumeCsrfToken(csrfToken))) {
    return { error: 'Invalid or expired security token. Please refresh the page and try again.' };
  }

  const providerValue = formData.get('provider');
  if (providerValue !== 'google' && providerValue !== 'github') {
    return { error: 'Choose a supported sign-in provider.' };
  }
  const provider = providerValue;
  const redirectValue = String(formData.get('redirectTo') ?? '/dashboard');
  const safeRedirect = isTrustedRedirect(redirectValue) ? redirectValue : '/dashboard';
  const client = getClient();
  // Platform builds the Supabase-hosted OAuth URL and appends its signed
  // state to the allowlisted Website callback. The local post-login
  // destination remains handled by that callback, not Platform.
  let result: Awaited<ReturnType<VeyraPlatformClient['oauthAuthorize']>>;
  try {
    result = await client.oauthAuthorize({
      provider,
      redirectTo: `${appUrl.replace(/\/$/, '')}/callback`,
    });
  } catch (error) {
    const normalized = normalizeError(error, 'Unable to start provider sign-in.');
    return { error: userFriendlyMessage(normalized), code: normalized.code };
  }
  if (!result.codeVerifier) {
    return {
      error: 'Provider sign-in is not available right now. Please use email and password or try again later.',
      code: 'OAUTH_CONFIGURATION_ERROR',
    };
  }
  const cookieStore = await cookies();
  writeOAuthStateCookie(cookieStore, result.state);
  writeOAuthVerifierCookie(cookieStore, result.codeVerifier);
  writeOAuthRedirectCookie(cookieStore, safeRedirect);
  redirect(result.authorizationUrl);
}
