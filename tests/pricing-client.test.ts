import { describe, it, expect, vi, afterEach } from 'vitest';
import { VeyraPlatformClient } from '@/services/platform/client';

function ok(data: unknown) {
  const payload = data && typeof data === 'object' ? data : {};
  return { ok: true, status: 200, json: async () => ({ ok: true, requestId: 'req-1', ...payload }) } as Response;
}

describe('pricing client contracts', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('resolves a billing region without authentication', async () => {
    const fetchMock = vi.fn().mockResolvedValue(ok({
      country: 'ZA',
      currency: 'ZAR',
      currencySymbol: 'R',
      currencyExponent: 2,
      detectedBy: 'geolocation',
      isSupported: true,
      availableCurrencies: [{ country: 'ZA', currency: 'ZAR', currencySymbol: 'R' }],
    }));
    vi.stubGlobal('fetch', fetchMock);
    const client = new VeyraPlatformClient({ baseUrl: 'https://api.test', getToken: () => 'token' });
    const result = await client.resolveCountry();
    expect(result.country).toBe('ZA');
    expect(result.detectedBy).toBe('geolocation');
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('https://api.test/api/v1/pricing/resolve');
    expect((init.headers as Record<string, string>).Authorization).toBeUndefined();
  });

  it('sends the explicit region to the resolver', async () => {
    const fetchMock = vi.fn().mockResolvedValue(ok({ country: 'KE', currency: 'KES', isSupported: true }));
    vi.stubGlobal('fetch', fetchMock);
    const client = new VeyraPlatformClient({ baseUrl: 'https://api.test', getToken: () => null });
    await client.resolveCountry('ke');
    expect((fetchMock.mock.calls[0] as [string])[0]).toBe('https://api.test/api/v1/pricing/resolve?country=ke');
  });

  it('persists the selected country with the authenticated token', async () => {
    const fetchMock = vi.fn().mockResolvedValue(ok({ country: 'ZA', persisted: true }));
    vi.stubGlobal('fetch', fetchMock);
    const client = new VeyraPlatformClient({ baseUrl: 'https://api.test', getToken: () => 'jwt' });
    await client.setBillingCountry('ZA');
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('https://api.test/api/v1/account/billing-country');
    expect(init.method).toBe('PUT');
    expect((init.headers as Record<string, string>).Authorization).toBe('Bearer jwt');
    expect(JSON.parse(String(init.body))).toEqual({ country: 'ZA' });
  });

  it('preserves server-authoritative allowance metadata in plan pricing', async () => {
    const fetchMock = vi.fn().mockResolvedValue(ok({
      country: 'ZA',
      currency: 'ZAR',
      currencySymbol: 'R',
      currencyExponent: 2,
      source: 'live',
      checkoutAvailable: true,
      plans: [{
        planId: 'plan-1',
        planName: 'Starter',
        planFamily: 'cloud',
        currency: 'ZAR',
        amountCents: 2999,
        billingInterval: 'monthly',
        isAvailable: true,
        tier: 'Starter',
        includedUsageSeconds: 1200,
        maxSessionSeconds: 600,
        modelUsageMultipliers: { premium: 20000 },
        pricingMode: 'manual_regional_override',
      }],
    }));
    vi.stubGlobal('fetch', fetchMock);
    const client = new VeyraPlatformClient({ baseUrl: 'https://api.test', getToken: () => null });
    const result = await client.getPlanPricing('ZA', 'ZAR');
    expect(result.plans[0]).toMatchObject({
      includedUsageSeconds: 1200,
      maxSessionSeconds: 600,
      modelUsageMultipliers: { premium: 20000 },
      pricingMode: 'manual_regional_override',
    });
  });
});
