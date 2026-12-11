'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/components/auth/auth-provider';
import { VeyraPlatformClient } from '@/services/platform/client';
import { userFriendlyMessage, isAuthError, normalizeError } from '@/services/platform/errors';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

function formatCurrency(amount: number, currency: string) {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  });
  return formatter.format(amount);
}

type PricingPlan = {
  planId: string;
  planName: string;
  planFamily: string;
  description?: string;
  currency: string;
  amountCents: number;
  billingInterval: 'weekly' | 'monthly' | 'yearly';
  isAvailable: boolean;
  tier?: string;
  maxSessionSeconds?: number | null;
  includedUsageSeconds?: number | null;
  modelUsageMultipliers?: Record<string, number> | null;
  creditsPurchasable?: boolean;
  priceVersion?: string | null;
  pricingMode?: 'manual_regional_override' | 'automatic_conversion';
};

type CachedPricing = {
  version: 1;
  country: string;
  currency: string;
  fetchedAt: string;
  plans: PricingPlan[];
};

type CreditPreset = {
  quantity: number;
  label?: string;
  isFeatured: boolean;
  totalCents: number;
  unitPriceCents: number;
  discountBps: number;
  savingsCents: number;
};

type CreditPriceBook = {
  priceBookId: string;
  version: number;
  currency: string;
  region: string;
  baseUnitPriceCents: number;
  minQuantity: number;
  maxQuantity: number;
  quantityStep: number;
  tiers: Array<{
    minQuantity: number;
    maxQuantity: number | null;
    unitPriceCents: number;
    discountBps: number;
    label?: string;
  }>;
  presets: CreditPreset[];
};

type CreditQuote = {
  priceBookId: string;
  pricingVersion: number;
  currency: string;
  region: string;
  quantity: number;
  baseUnitPriceCents: number;
  unitPriceCents: number;
  totalCents: number;
  savingsCents: number;
  discountBps: number;
  tier: { minQuantity: number; maxQuantity: number | null; label?: string };
};

function isValidCreditBook(value: unknown, currency: string): value is CreditPriceBook {
  if (!value || typeof value !== 'object') return false;
  const book = value as Partial<CreditPriceBook>;
  return typeof book.priceBookId === 'string' &&
    typeof book.version === 'number' && book.version > 0 &&
    book.currency === currency &&
    typeof book.baseUnitPriceCents === 'number' && book.baseUnitPriceCents > 0 &&
    Number.isSafeInteger(book.minQuantity) && Number.isSafeInteger(book.maxQuantity) &&
    Number.isSafeInteger(book.quantityStep) && (book.quantityStep as number) > 0 &&
    Array.isArray(book.tiers) && book.tiers.length > 0 &&
    Array.isArray(book.presets);
}

const pricingFaqs = [
  {
    question: 'Why do prices change by region?',
    answer:
      'The Veyra Platform publishes offers per billing market and currency. We resolve your country from your account or trusted regional metadata, and you can correct it above. Where an administrator has not configured a local price, an indicative conversion may be shown using a verified, timestamped rate — checkout still charges the published currency.',
  },
  {
    question: 'What do included usage and session limits mean?',
    answer:
      'Each plan publishes two separate limits: the maximum duration of one cloud session, and the total cloud assistance included for the billing period. Premium models can consume more allowance. The Platform meters actual usage and enforces both limits; the numbers on this page come from the Platform, not from this website.',
  },
  {
    question: 'Can I pay in USD?',
    answer:
      'USD is only offered where the Paystack merchant configuration supports collecting it. Otherwise any USD figure is an indicative comparison; checkout charges the published local currency. Completing checkout never depends on a live exchange-rate request.',
  },
  {
    question: 'What happens if I choose a plan without an account?',
    answer:
      'You will be directed to sign in before checkout begins. No subscription or payment action is completed by the pricing page alone.',
  },
  {
    question: 'Are local models included in VEYRA Cloud plans?',
    answer:
      'Local and bring-your-own-provider modes are separate from VEYRA Cloud subscriptions. Provider charges, model access, and hardware requirements vary by configuration.',
  },
  {
    question: 'What does “price needs verification” mean?',
    answer:
      'A cached or previously loaded offer is visible for reference, but checkout remains disabled until the current offer is confirmed again by the Platform.',
  },
  {
    question: 'How are credit packages priced?',
    answer:
      'The Platform returns versioned credit price books in integer minor units. Larger quantities can unlock a lower unit price. The total you see is a live quote and is recomputed server-side before a Paystack checkout is created.',
  },
];

const PRICING_CACHE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const pricingCacheKey = (country: string, currency: string) =>
  `veyra:pricing:v1:${country.toUpperCase()}:${currency.toUpperCase()}`;
const REGION_KEY = 'veyra:billing-region';

type BillingRegion = {
  country: string;
  currency: string;
  currencySymbol: string;
  detectedBy?: 'explicit' | 'account' | 'geolocation' | 'default';
};

const REGION_COOKIE = 'veyra_billing_region';
const COOKIE_MAX_AGE_SECONDS = 365 * 24 * 60 * 60;

function isBillingRegion(value: unknown): value is BillingRegion {
  if (!value || typeof value !== 'object') return false;
  const region = value as Partial<BillingRegion>;
  return typeof region.country === 'string' && /^[A-Z]{2}$/.test(region.country) &&
    typeof region.currency === 'string' && /^[A-Z]{3}$/.test(region.currency) &&
    typeof region.currencySymbol === 'string';
}

function readSavedRegion(): BillingRegion | null {
  try {
    const cookie = document.cookie
      .split(';')
      .map((part) => part.trim())
      .find((part) => part.startsWith(`${REGION_COOKIE}=`));
    const fromCookie = cookie ? JSON.parse(decodeURIComponent(cookie.slice(REGION_COOKIE.length + 1))) : null;
    if (isBillingRegion(fromCookie)) return { ...fromCookie, detectedBy: 'explicit' };
    const raw = localStorage.getItem(REGION_KEY);
    if (!raw) return null;
    const value: unknown = JSON.parse(raw);
    return isBillingRegion(value) ? { ...value, detectedBy: 'explicit' } : null;
  } catch { return null; }
}

function saveRegion(region: BillingRegion): void {
  try {
    localStorage.setItem(REGION_KEY, JSON.stringify(region));
    // Safe, non-sensitive preference cookie. No IP or precise location data.
    document.cookie = `${REGION_COOKIE}=${encodeURIComponent(JSON.stringify(region))}; path=/; max-age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax`;
  } catch { /* ignore storage restrictions */ }
}

function formatMinutes(seconds?: number | null): string | null {
  if (!Number.isFinite(seconds) || !seconds || seconds <= 0) return null;
  const minutes = Math.round((seconds as number) / 60);
  return `${minutes} min`;
}

function isPricingPlan(value: unknown, currency: string): value is PricingPlan {
  if (!value || typeof value !== 'object') return false;
  const plan = value as Partial<PricingPlan>;
  return typeof plan.planId === 'string' && plan.planId.length > 0 &&
    typeof plan.planName === 'string' && typeof plan.planFamily === 'string' &&
    (plan.description === undefined || typeof plan.description === 'string') &&
    (plan.currency === currency || plan.currency === 'USD') && Number.isSafeInteger(plan.amountCents) && plan.amountCents! > 0 &&
    (plan.billingInterval === 'weekly' || plan.billingInterval === 'monthly' || plan.billingInterval === 'yearly') &&
    typeof plan.isAvailable === 'boolean';
}

function readCachedPricing(country: string, currency: string): CachedPricing | null {
  try {
    const raw = localStorage.getItem(pricingCacheKey(country, currency));
    if (!raw) return null;
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object') return null;
    const cached = value as Partial<CachedPricing>;
    const fetchedAt = typeof cached.fetchedAt === 'string' ? Date.parse(cached.fetchedAt) : NaN;
    if (cached.version !== 1 || cached.country !== country || cached.currency !== currency ||
      !Number.isFinite(fetchedAt) || fetchedAt > Date.now() ||
      Date.now() - fetchedAt > PRICING_CACHE_MAX_AGE_MS || !Array.isArray(cached.plans) ||
      cached.plans.length === 0 || !cached.plans.every((plan) => isPricingPlan(plan, currency))) return null;
    return cached as CachedPricing;
  } catch {
    return null;
  }
}

function validatePricingPlans(value: unknown, currency: string): PricingPlan[] {
  if (!Array.isArray(value) || !value.every((plan) => isPricingPlan(plan, currency))) {
    throw new Error('The Platform returned invalid regional pricing data.');
  }
  return value;
}

export default function PricingPage() {
  const { session, client } = useAuth();
  const [countries, setCountries] = useState<any[]>([]);
  const [detected, setDetected] = useState<BillingRegion | null>(null);
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [plansSource, setPlansSource] = useState<'live' | 'cache' | null>(null);
  const [cachedAt, setCachedAt] = useState<string | null>(null);
  const [billingInterval, setBillingInterval] = useState<'weekly' | 'monthly' | 'yearly'>('monthly');
  const [exchangeRate, setExchangeRate] = useState<{
    rate: number;
    timestamp: string;
    isLive: boolean;
    rateTimestamp?: string;
    source?: string;
    isStale?: boolean;
  } | null>(null);
  const [exchangeRateError, setExchangeRateError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [plansLoading, setPlansLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [checkoutPlanId, setCheckoutPlanId] = useState<string | null>(null);
  const [checkoutNotice, setCheckoutNotice] = useState<string | null>(null);
  const [creditBook, setCreditBook] = useState<CreditPriceBook | null>(null);
  const [creditLoading, setCreditLoading] = useState(true);
  const [creditError, setCreditError] = useState<string | null>(null);
  const [creditSource, setCreditSource] = useState<'live' | 'cache' | null>(null);
  const [creditQuantity, setCreditQuantity] = useState(0);
  const [creditQuote, setCreditQuote] = useState<CreditQuote | null>(null);
  const [creditQuoting, setCreditQuoting] = useState(false);
  const [creditCheckout, setCreditCheckout] = useState(false);

  useEffect(() => {
    const checkout = new URLSearchParams(window.location.search).get('checkout');
    if (checkout === 'complete') setCheckoutNotice('Checkout returned successfully. The Platform will show an active plan only after payment is verified.');
    if (checkout === 'credits-complete') setCheckoutNotice('Checkout returned successfully. Credits appear in your balance only after the payment webhook is verified.');
    if (checkout === 'cancelled') setCheckoutNotice('Checkout was cancelled. No subscription or credit change was made.');
  }, []);

  useEffect(() => {
    if (!client) return;
    const c = client as VeyraPlatformClient;
    let cancelled = false;
    const load = async () => {
      try {
        // Country resolution and the supported-country list are both public.
        // The resolver uses account country for signed-in users and trusted
        // edge geolocation (when enabled) for anonymous visitors.
        const [countriesData, resolved] = await Promise.all([
          c.listPricingCountries(),
          c.resolveCountry(),
        ]);
        if (!countriesData.ok) throw new Error('The Platform could not return supported billing regions.');

        const supportedCountries = (countriesData.countries ?? []).filter(
          (country: any) => country?.isSupported && typeof country.country === 'string',
        );
        if (cancelled) return;
        setCountries(supportedCountries);

        // A saved explicit choice wins, but only if it is still supported.
        const saved = readSavedRegion();
        const savedStillSupported = saved && supportedCountries.some(
          (country: any) => country.country === saved.country && country.currency === saved.currency,
        );
        if (saved && !savedStillSupported) {
          try { localStorage.removeItem(REGION_KEY); } catch { /* ignore */ }
          document.cookie = `${REGION_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
        }

        const resolvedRegion = resolved.ok && resolved.isSupported && resolved.currency
          ? {
              country: resolved.country,
              currency: resolved.currency,
              currencySymbol: resolved.currencySymbol ?? '$',
              detectedBy: resolved.detectedBy,
            }
          : null;
        const firstRegion = supportedCountries[0];
        const fallbackRegion = firstRegion ? {
          country: firstRegion.country,
          currency: firstRegion.currency,
          currencySymbol: firstRegion.currencySymbol,
          detectedBy: 'default' as const,
        } : null;

        const chosen = savedStillSupported ? { ...saved!, detectedBy: 'explicit' as const }
          : resolvedRegion ?? fallbackRegion;
        if (chosen && !cancelled) setDetected((current) => current ?? chosen);
      } catch (err: any) {
        setError(userFriendlyMessage(normalizeError(err)));
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [client, session?.accessToken]);

  useEffect(() => {
    if (!client || !detected) return;
    const c = client as VeyraPlatformClient;
    let cancelled = false;
    setError(null);
    const cached = readCachedPricing(detected.country, detected.currency);
    setPlans(cached?.plans ?? []);
    setPlansSource(cached ? 'cache' : null);
    setCachedAt(cached?.fetchedAt ?? null);
    setPlansLoading(true);
    const load = async () => {
      try {
        const result = await c.getPlanPricing(detected.country, detected.currency);
        if (!result.ok) throw new Error('The Platform could not load pricing for this region.');
        const livePlans = validatePricingPlans(result.plans, detected.currency);
        const pricingMetadata = result as typeof result & { source?: 'live' | 'cache'; retrievedAt?: string; checkoutAvailable?: boolean };
        const responseIsCached = pricingMetadata.source === 'cache' || pricingMetadata.checkoutAvailable === false;
        const retrievedAt = responseIsCached && typeof pricingMetadata.retrievedAt === 'string' && Number.isFinite(Date.parse(pricingMetadata.retrievedAt))
          ? pricingMetadata.retrievedAt
          : new Date().toISOString();
        if (!cancelled) {
          setPlans(livePlans);
          setPlansSource(responseIsCached ? 'cache' : 'live');
          setCachedAt(responseIsCached ? retrievedAt : null);
          try {
            const key = pricingCacheKey(detected.country, detected.currency);
            if (livePlans.length) {
              localStorage.setItem(key, JSON.stringify({ version: 1, country: detected.country, currency: detected.currency, fetchedAt: retrievedAt, plans: livePlans } satisfies CachedPricing));
            } else {
              localStorage.removeItem(key);
            }
          } catch {
            // A storage restriction does not prevent live pricing or checkout.
          }
        }
      } catch (err: any) {
        const apiError = normalizeError(err, 'The Platform could not return valid prices for this region.');
        if (!cancelled && !isAuthError(apiError)) {
          setError(cached
            ? 'The Platform is temporarily unavailable. Showing the last verified price; checkout is disabled until the current offer can be confirmed.'
            : userFriendlyMessage(apiError));
        }
      } finally {
        if (!cancelled) setPlansLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [client, detected]);

  useEffect(() => {
    if (!client || !detected) return;
    const c = client as VeyraPlatformClient;
    let cancelled = false;
    setCreditLoading(true);
    setCreditError(null);
    const load = async () => {
      try {
        const result = await c.getCreditPricing(detected.country, detected.currency);
        if (!result.ok) throw new Error('The Platform could not load credit packages for this region.');
        if (result.priceBook && !isValidCreditBook(result.priceBook, detected.currency)) {
          throw new Error('The Platform returned an invalid credit price book.');
        }
        if (!cancelled) {
          setCreditBook(result.priceBook);
          setCreditSource(result.checkoutAvailable === false ? 'cache' : 'live');
          const book = result.priceBook;
          if (book) {
            const initial = book.presets.find((preset) => preset.isFeatured)?.quantity
              ?? book.presets[0]?.quantity
              ?? book.minQuantity;
            setCreditQuantity(initial);
          } else {
            setCreditQuantity(0);
            setCreditQuote(null);
          }
        }
      } catch (err: any) {
        if (!cancelled) {
          setCreditBook(null);
          setCreditQuote(null);
          setCreditError(userFriendlyMessage(normalizeError(err, 'Credit packages are unavailable right now.')));
        }
      } finally {
        if (!cancelled) setCreditLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [client, detected]);

  useEffect(() => {
    if (!client || !detected || !creditBook || creditQuantity <= 0) {
      setCreditQuote(null);
      return;
    }
    const c = client as VeyraPlatformClient;
    let cancelled = false;
    setCreditQuoting(true);
    const timer = setTimeout(async () => {
      try {
        const result = await c.quoteCreditPurchase({
          country: detected.country,
          currency: detected.currency,
          quantity: creditQuantity,
        });
        if (!cancelled) setCreditQuote(result.quote);
      } catch {
        if (!cancelled) setCreditQuote(null);
      } finally {
        if (!cancelled) setCreditQuoting(false);
      }
    }, 250);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [client, detected, creditBook, creditQuantity]);

  useEffect(() => {
    if (!plans.some((plan) => plan.billingInterval === billingInterval) && plans[0]) {
      setBillingInterval(plans[0].billingInterval);
    }
  }, [plans, billingInterval]);

  // Fetch exchange rate for the detected currency
  useEffect(() => {
    if (!client || !detected) return;
    const c = client as VeyraPlatformClient;
    let cancelled = false;
    const load = async () => {
      try {
        // Only fetch exchange rate if the detected currency differs from USD
        if (detected.currency === 'USD') {
          setExchangeRate({ rate: 1, timestamp: new Date().toISOString(), isLive: true });
          return;
        }
        const result = await c.getExchangeRate('USD', detected.currency);
        if (!result.ok) throw new Error('Failed to fetch exchange rate');
        setExchangeRate({
          rate: result.rate,
          timestamp: result.timestamp,
          isLive: !result.isStale,
          rateTimestamp: result.rateTimestamp ?? result.timestamp,
          source: result.source,
          isStale: result.isStale ?? false,
        });
        setExchangeRateError(null);
      } catch (err: any) {
        // A missing verified rate disables the indicative conversion display;
        // it never changes a checkout amount.
        setExchangeRate(null);
        setExchangeRateError(userFriendlyMessage(normalizeError(err, 'Live currency conversion is unavailable.')));
      }
    };
    load();
    return () => { cancelled = true; };
  }, [client, detected]);

  const startCheckout = async (plan: { planId: string; billingInterval: 'weekly' | 'monthly' | 'yearly'; currency: string }) => {
    if (plansSource !== 'live') {
      setError('Reconnect to the Platform to verify the current offer before checkout.');
      return;
    }
    if (!session?.accessToken) {
      window.location.assign(`/login?redirectTo=${encodeURIComponent('/pricing')}`);
      return;
    }

    if (!client) return;
    const offerKey = `${plan.planId}:${plan.billingInterval}`;
    setCheckoutPlanId(offerKey);
    setError(null);
    try {
      const result = await (client as VeyraPlatformClient).createCheckoutSession({
        planId: plan.planId,
        billingInterval: plan.billingInterval,
        currency: plan.currency,
        successUrl: `${window.location.origin}/dashboard/billing?checkout=complete`,
        cancelUrl: `${window.location.origin}/pricing?checkout=cancelled`,
      });
      window.location.assign(result.checkoutUrl);
    } catch (err: any) {
      setError(userFriendlyMessage(normalizeError(err, 'Unable to start checkout. Please try again.')));
      setCheckoutPlanId(null);
    }
  };

  const startCreditCheckout = async () => {
    if (!client || !detected || !creditQuote) {
      setCreditError('Choose a credit quantity and reconnect to the Platform to verify the quote.');
      return;
    }
    if (creditSource !== 'live') {
      setCreditError('Reconnect to the Platform to verify the current credit quote before checkout.');
      return;
    }
    if (!session?.accessToken) {
      window.location.assign(`/login?redirectTo=${encodeURIComponent('/pricing')}`);
      return;
    }

    setCreditCheckout(true);
    setCreditError(null);
    try {
      const result = await (client as VeyraPlatformClient).requestCreditPurchase({
        quantity: creditQuote.quantity,
        currency: creditQuote.currency,
        country: detected.country,
        successUrl: `${window.location.origin}/pricing?checkout=credits-complete`,
        cancelUrl: `${window.location.origin}/pricing?checkout=cancelled`,
      });
      window.location.assign(result.checkoutUrl);
    } catch (err: any) {
      setCreditError(userFriendlyMessage(normalizeError(err, 'Unable to start credit checkout. No charge was made.')));
      setCreditCheckout(false);
    }
  };

  const visiblePlans = plans.filter((plan) => plan.billingInterval === billingInterval);
  const hasForeignCurrencyPlans = visiblePlans.some((plan) => plan.currency !== detected?.currency);

  // USD equivalent for display only — never used as the checkout amount.
  // Checkout always charges in plan.currency.
  const usdRate = exchangeRate?.rate ?? null;
  const showUsdEquivalent = detected?.currency && detected.currency !== 'USD' && usdRate;

  const countryOptions = Array.from(
    new Map(countries.map((country: any) => [country.country, country])).values(),
  ) as Array<{ country: string; countryName: string; currency: string; currencySymbol: string }>;
  const currencyOptions = countries.filter((country: any) => country.country === detected?.country);
  const regionLabel = detected?.detectedBy === 'geolocation'
    ? 'Detected from your region'
    : detected?.detectedBy === 'account'
      ? 'Saved on your account'
      : detected?.detectedBy === 'explicit'
        ? 'Your selection'
        : 'Default region';

  function applyRegion(region: BillingRegion) {
    setDetected({ ...region, detectedBy: 'explicit' });
    saveRegion(region);
    // Authenticated users get a durable preference; failures never block display.
    if (session?.accessToken && client) {
      void (client as VeyraPlatformClient).setBillingCountry(region.country).catch(() => undefined);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="mx-auto max-w-5xl px-5 pb-16 pt-28 lg:px-8">
          <div role="status" className="rounded-2xl border border-border bg-white p-8">
            <span className="sr-only">Loading regional pricing</span>
            <div className="h-3 w-28 animate-pulse rounded bg-secondary" />
            <div className="mt-4 h-9 w-2/3 animate-pulse rounded bg-secondary" />
            <div className="mt-3 h-5 w-full max-w-xl animate-pulse rounded bg-secondary" />
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[0, 1, 2].map((item) => (
                <div key={item} className="h-56 animate-pulse rounded-xl border border-border bg-background" />
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <section aria-labelledby="pricing-title" className="relative overflow-hidden border-b border-[#E4E7F0] bg-[#FBFAFF] pb-12 pt-24 sm:pt-28 min-[900px]:pb-16 min-[900px]:pt-32">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(107,79,224,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(107,79,224,0.055) 1px, transparent 1px)',
              backgroundSize: '72px 72px',
              WebkitMaskImage:
                'radial-gradient(ellipse 78% 68% at 50% 0%, #000 10%, transparent 78%)',
              maskImage: 'radial-gradient(ellipse 78% 68% at 50% 0%, #000 10%, transparent 78%)',
            }}
          />
          <div className="relative mx-auto max-w-[1180px] px-5 min-[700px]:px-12">
            <div className="grid gap-8 min-[1000px]:grid-cols-[1.2fr_0.8fr] min-[1000px]:items-end">
              <div>
                <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5638C4]">
                  <span className="h-px w-6 bg-[#6B4FE0]" aria-hidden="true" />
                  Pricing / Published by the Platform
                </p>
                <h1
                  id="pricing-title"
                  className="mt-5 max-w-[560px] text-balance text-[40px] font-bold leading-[1.04] tracking-[-0.04em] text-[#0F1B3D] min-[700px]:text-[54px]"
                >
                  Simple plans. Honest limits.
                </h1>
                <p className="mt-4 max-w-[560px] text-[16px] leading-[1.7] text-[#3B4766]">
                  Prices, offer details and availability come from the VEYRA Platform. Only published
                  offers appear below, in the currency checkout actually charges.
                </p>
              </div>
              <div className="min-[1000px]:justify-self-end">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9AA1B8]">
                  Billing interval
                </p>
                <div className="inline-flex rounded-full border border-[#E4E7F0] bg-white p-1 shadow-sm" role="group" aria-label="Billing interval">
                  {(['weekly', 'monthly', 'yearly'] as const).map((interval) => (
                    <button
                      key={interval}
                      type="button"
                      aria-pressed={billingInterval === interval}
                      onClick={() => setBillingInterval(interval)}
                      className={`min-h-10 rounded-full px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                        billingInterval === interval
                          ? 'bg-[#6B4FE0] text-white shadow-sm'
                          : 'text-[#596580] hover:text-[#0F1B3D]'
                      }`}
                    >
                      {interval === 'weekly' ? 'Weekly' : interval === 'monthly' ? 'Monthly' : 'Annual'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="available-plans-title" className="py-12 md:py-16">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            {checkoutNotice && (
              <div role="status" className="mb-6 rounded-xl border border-veyra-design-lavender-200 bg-veyra-design-lavender-50 px-4 py-3 text-sm text-veyra-navy">
                {checkoutNotice}
              </div>
            )}
            {detected && (
              <div className="mb-8 rounded-2xl border border-border bg-[#F7F8FC] p-4 sm:p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-veyra-indigo">
                      Billing region
                    </p>
                    <p className="mt-1 text-base font-semibold text-veyra-navy">
                      {countryOptions.find((country) => country.country === detected.country)?.countryName ?? detected.country}
                      {' — '}
                      <span className="text-veyra-indigo">{detected.currency}</span>
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {regionLabel}. You can change it below.
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div>
                      <label htmlFor="pricing-country" className="mb-1 block text-xs font-semibold text-veyra-navy">
                        Country / region
                      </label>
                      <select
                        id="pricing-country"
                        value={detected.country}
                        onChange={(event) => {
                          const country = countryOptions.find((item) => item.country === event.target.value);
                          if (country) applyRegion({
                            country: country.country,
                            currency: country.currency,
                            currencySymbol: country.currencySymbol,
                          });
                        }}
                        className="min-h-11 w-full rounded-xl border border-border bg-white px-3 text-sm text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {countryOptions.map((country) => (
                          <option key={country.country} value={country.country}>{country.countryName}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="pricing-currency" className="mb-1 block text-xs font-semibold text-veyra-navy">
                        Display currency
                      </label>
                      <select
                        id="pricing-currency"
                        value={detected.currency}
                        onChange={(event) => {
                          const selected = currencyOptions.find((item: any) => item.currency === event.target.value);
                          if (selected) applyRegion({
                            country: selected.country,
                            currency: selected.currency,
                            currencySymbol: selected.currencySymbol,
                          });
                        }}
                        className="min-h-11 w-full rounded-xl border border-border bg-white px-3 text-sm text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {currencyOptions.map((currency: any) => (
                          <option key={currency.currency} value={currency.currency}>{currency.currency}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                  Prices come from the VEYRA Platform for the selected market. A USD amount, when shown, is an
                  indicative comparison using a verified exchange rate — checkout always charges the published
                  currency shown on each plan.
                </p>
              </div>
            )}
            <div className="mb-6">
              <h2 id="available-plans-title" className="text-2xl font-bold tracking-tight text-veyra-navy">
                Available Cloud plans
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {detected
                  ? `Showing ${billingInterval === 'yearly' ? 'annual' : billingInterval === 'weekly' ? 'weekly' : 'monthly'} offers for ${detected.country}.`
                  : 'Offers are based on the billing region returned by the Platform.'}
              </p>
            </div>
            {error && plans.length > 0 && (
              <div role="alert" className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                {error}
              </div>
            )}

            {plansLoading && !plans.length && detected ? (
              <div role="status" className="rounded-xl border border-border bg-white p-8 text-center text-sm text-muted-foreground">
                Loading configured plans…
              </div>
            ) : detected && visiblePlans.length > 0 ? (
              <>
              {plansSource === 'cache' && cachedAt && (
                <div role="status" className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                  Showing the last verified price retrieved {new Date(cachedAt).toLocaleString()}. It is for reference only; reconnect to confirm the offer before checkout.
                </div>
              )}
              {hasForeignCurrencyPlans && !exchangeRate?.rate && exchangeRateError && (
                <div role="status" className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                  Live currency conversion is unavailable. Offers in a different currency are shown in their published currency.
                </div>
              )}
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {visiblePlans.map((plan) => {
                  const offerKey = `${plan.planId}:${plan.billingInterval}`;
                  const isSameCurrency = plan.currency === detected.currency;
                  // Never present an exchange-rate estimate as the checkout
                  // amount. The published offer currency is what Paystack
                  // charges; checkout uses plan.currency.
                  const displayCurrency = plan.currency;
                  const displayAmount = plan.amountCents / 100;
                  const usdEquivalent = showUsdEquivalent ? 'USD' : null;
                  const usdEquivalentAmount = usdEquivalent && usdRate
                    ? plan.currency === detected.currency
                      ? displayAmount / usdRate
                      : plan.currency === 'USD'
                        ? displayAmount
                        : null
                    : null;
                  const matchingMonthly = plan.billingInterval === 'yearly'
                    ? plans.find((p) => p.billingInterval === 'monthly' && p.planFamily === plan.planFamily && p.currency === plan.currency)
                    : null;
                  const annualSavingsPct = matchingMonthly && matchingMonthly.amountCents * 12 > plan.amountCents
                    ? Math.round(((matchingMonthly.amountCents * 12 - plan.amountCents) / (matchingMonthly.amountCents * 12)) * 100)
                    : null;
                  const equivalentMonthlyAmount = plan.billingInterval === 'yearly'
                    ? displayAmount / 12
                    : null;
                  return <article
                    key={offerKey}
                    className="flex h-full flex-col rounded-2xl border border-border bg-white p-5 sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-veyra-indigo">
                          {plan.planFamily} plan
                        </p>
                        <h3 className="mt-2 text-xl font-bold text-veyra-navy">{plan.planName}</h3>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          plan.isAvailable
                            ? 'bg-emerald-50 text-emerald-800'
                            : 'bg-secondary text-muted-foreground'
                        }`}>
                          {plan.isAvailable ? 'Available' : 'Unavailable'}
                        </span>
                        {annualSavingsPct !== null && annualSavingsPct > 0 && (
                          <span className="rounded-full bg-[#ECE9FB] px-2.5 py-0.5 text-[11px] font-semibold text-[#5638C4]">
                            Save {annualSavingsPct}% vs monthly
                          </span>
                        )}
                      </div>
                    </div>
                    {plan.description && (
                      <p className="mt-3 min-h-12 text-sm leading-6 text-muted-foreground">
                        {plan.description}
                      </p>
                    )}
                    <div className="mt-6 flex flex-wrap items-baseline gap-2">
                      <span className="text-3xl font-bold tracking-tight text-veyra-navy">
                        {formatCurrency(displayAmount, displayCurrency)}
                      </span>
                      {usdEquivalent && usdEquivalentAmount !== null && usdEquivalent !== plan.currency && (
                        <span className="text-sm text-muted-foreground" title={exchangeRate?.rateTimestamp ? `Rate as at ${new Date(exchangeRate.rateTimestamp).toLocaleString()}` : undefined}>
                          ≈ {formatCurrency(usdEquivalentAmount, usdEquivalent)} indicative
                        </span>
                      )}
                      <span className="text-sm text-muted-foreground">
                        /{plan.billingInterval === 'yearly' ? 'year' : plan.billingInterval === 'weekly' ? 'week' : 'month'}
                      </span>
                    </div>
                    {plan.billingInterval === 'yearly' && equivalentMonthlyAmount !== null && (
                      <p className="mt-1 text-xs font-medium text-[#5638C4]">
                        ≈ {formatCurrency(equivalentMonthlyAmount, displayCurrency)}/month equivalent · Billed as a full-year payment
                      </p>
                    )}
                    {plan.billingInterval === 'weekly' && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        Billed weekly · No weekly discount
                      </p>
                    )}
                    <p className="mt-2 min-h-10 text-xs leading-5 text-muted-foreground">
                      {isSameCurrency
                        ? 'Published regional price; checkout charges this currency'
                        : `Published in ${plan.currency}; checkout charges ${plan.currency}`}
                      {' · '}
                      {plan.pricingMode === 'automatic_conversion'
                        ? 'Automatic conversion estimate'
                        : 'Manually configured regional price'}
                    </p>
                    {(plan.includedUsageSeconds || plan.maxSessionSeconds) && (
                      <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-border bg-[#F7F8FC] px-3 py-3 text-xs">
                        <div>
                          <dt className="text-muted-foreground">Included cloud usage</dt>
                          <dd className="mt-0.5 font-semibold text-veyra-navy">
                            {formatMinutes(plan.includedUsageSeconds) ?? 'Unlimited/not set'}
                            {' per period'}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-muted-foreground">Max session</dt>
                          <dd className="mt-0.5 font-semibold text-veyra-navy">
                            {formatMinutes(plan.maxSessionSeconds) ?? 'Not set'}
                          </dd>
                        </div>
                        {plan.modelUsageMultipliers && Object.keys(plan.modelUsageMultipliers).length > 0 && (
                          <div className="col-span-2">
                            <dt className="text-muted-foreground">Model usage rates</dt>
                            <dd className="mt-0.5 text-veyra-navy">
                              {Object.entries(plan.modelUsageMultipliers)
                                .map(([model, multiplier]) => `${model}: ${(multiplier / 100).toFixed(2)}×`)
                                .join(' · ')}
                            </dd>
                          </div>
                        )}
                      </dl>
                    )}
                    <div className="mt-auto border-t border-border pt-5">
                      <Button
                        disabled={!plan.isAvailable || plansSource !== 'live' || checkoutPlanId === offerKey}
                        onClick={() => startCheckout(plan)}
                        className="w-full"
                      >
                        {checkoutPlanId === offerKey
                          ? 'Connecting to checkout…'
                          : !plan.isAvailable
                            ? 'Unavailable'
                          : plansSource !== 'live'
                            ? 'Price needs verification'
                            : session?.accessToken
                            ? 'Continue to checkout'
                            : 'Sign in to continue'}
                      </Button>
                    </div>
                  </article>;
                })}
              </div>
              </>
            ) : plans.length > 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-white p-8 text-center">
                <h3 className="text-lg font-semibold text-veyra-navy">
                  No {billingInterval === 'yearly' ? 'annual' : billingInterval === 'weekly' ? 'weekly' : 'monthly'} offers are published for this region
                </h3>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                  Try the other billing interval or choose a different supported region. VEYRA does not estimate unpublished prices.
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-white p-8 text-center">
                <h3 className="text-lg font-semibold text-veyra-navy">
                  {error ? 'Regional pricing is unavailable' : detected ? 'No plans are published yet' : 'Choose a supported region'}
                </h3>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                  {error
                    ? error
                    : detected
                      ? 'No Cloud plans are currently available for this region.'
                      : 'The Platform did not return a supported billing region.'}
                </p>
              </div>
              )}
            </div>
          </section>

          <section aria-labelledby="credit-packages-title" className="border-t border-border bg-white py-12 md:py-16">
            <div className="mx-auto max-w-5xl px-5 lg:px-8">
              <div className="mb-8 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-veyra-indigo">
                  Pay as you go
                </p>
                <h2 id="credit-packages-title" className="mt-3 text-2xl font-bold tracking-tight text-veyra-navy md:text-3xl">
                  Credit packages
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Credits are priced by the Platform in your billing currency. Larger quantities unlock a lower unit price.
                  Nothing is charged until Paystack confirms the payment.
                </p>
              </div>

              {creditError && (
                <div role="alert" className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                  {creditError}
                </div>
              )}

              {creditLoading ? (
                <div role="status" className="rounded-xl border border-border bg-background p-8 text-center text-sm text-muted-foreground">
                  Loading credit packages…
                </div>
              ) : creditBook ? (
                <>
                  {creditSource === 'cache' && (
                    <div role="status" className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                      Showing a cached credit catalogue for reference. Reconnect to confirm the current quote before checkout.
                    </div>
                  )}

                  {creditBook.presets.length > 0 && (
                    <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {creditBook.presets.map((preset) => {
                        const selected = creditQuantity === preset.quantity;
                        return (
                          <button
                            key={preset.quantity}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setCreditQuantity(preset.quantity)}
                            className={`rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                              selected
                                ? 'border-veyra-indigo bg-[#F5F2FF]'
                                : 'border-border bg-white hover:border-veyra-indigo/50'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-sm font-semibold text-veyra-navy">
                                {preset.label ?? `${preset.quantity.toLocaleString()} credits`}
                              </span>
                              {preset.isFeatured && (
                                <span className="rounded-full bg-veyra-indigo px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                                  Popular
                                </span>
                              )}
                            </div>
                            <p className="mt-2 text-lg font-bold text-veyra-navy">
                              {formatCurrency(preset.totalCents / 100, creditBook.currency)}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                              {formatCurrency(preset.unitPriceCents / 100, creditBook.currency)} per credit
                              {preset.savingsCents > 0 && ` · save ${formatCurrency(preset.savingsCents / 100, creditBook.currency)}`}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <div className="grid gap-4 rounded-2xl border border-border bg-[#F7F8FC] p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                    <div>
                      <label htmlFor="credit-quantity" className="text-sm font-semibold text-veyra-navy">
                        Choose a quantity
                      </label>
                      <div className="mt-2 flex items-center gap-3">
                        <input
                          id="credit-quantity"
                          type="number"
                          inputMode="numeric"
                          min={creditBook.minQuantity}
                          max={creditBook.maxQuantity}
                          step={creditBook.quantityStep}
                          value={creditQuantity || ''}
                          onChange={(event) => {
                            const next = Number.parseInt(event.target.value, 10);
                            setCreditQuantity(Number.isFinite(next) ? next : 0);
                          }}
                          className="min-h-11 w-40 rounded-xl border border-border bg-white px-3 text-sm text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        />
                        <span className="text-xs text-muted-foreground">
                          Between {creditBook.minQuantity.toLocaleString()} and {creditBook.maxQuantity.toLocaleString()}
                          {creditBook.quantityStep > 1 ? `, in steps of ${creditBook.quantityStep}` : ''}
                        </span>
                      </div>
                      <p className="mt-3 text-xs leading-5 text-muted-foreground">
                        Price book version {creditBook.version}. Your final total is recomputed by the Platform at checkout.
                      </p>
                    </div>
                    <div className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-white p-4">
                      <div aria-live="polite">
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Your total</p>
                        <p className="mt-1 text-3xl font-bold tracking-tight text-veyra-navy">
                          {creditQuoting
                            ? '…'
                            : creditQuote
                              ? formatCurrency(creditQuote.totalCents / 100, creditQuote.currency)
                              : '—'}
                        </p>
                        {creditQuote && (
                          <p className="mt-1 text-xs text-muted-foreground">
                            {formatCurrency(creditQuote.unitPriceCents / 100, creditQuote.currency)} per credit
                            {creditQuote.savingsCents > 0 && ` · you save ${formatCurrency(creditQuote.savingsCents / 100, creditQuote.currency)}`}
                          </p>
                        )}
                      </div>
                      <Button
                        disabled={!creditQuote || creditQuoting || creditCheckout || creditSource !== 'live'}
                        onClick={startCreditCheckout}
                        className="w-full"
                      >
                        {creditCheckout
                          ? 'Connecting to checkout…'
                          : creditSource !== 'live'
                            ? 'Quote needs verification'
                            : session?.accessToken
                              ? 'Buy credits'
                              : 'Sign in to buy credits'}
                      </Button>
                    </div>
                  </div>

                  {creditBook.tiers.length > 1 && (
                    <div className="mt-5 overflow-hidden rounded-xl border border-border">
                      <table className="w-full text-left text-sm">
                        <caption className="sr-only">Credit unit-price tiers</caption>
                        <thead className="bg-background text-xs uppercase tracking-wide text-muted-foreground">
                          <tr>
                            <th scope="col" className="px-4 py-3 font-semibold">Quantity</th>
                            <th scope="col" className="px-4 py-3 font-semibold">Unit price</th>
                            <th scope="col" className="px-4 py-3 font-semibold">Discount</th>
                          </tr>
                        </thead>
                        <tbody>
                          {creditBook.tiers.map((tier) => (
                            <tr key={tier.minQuantity} className="border-t border-border">
                              <td className="px-4 py-3 text-veyra-navy">
                                {tier.label ?? (tier.maxQuantity === null
                                  ? `${tier.minQuantity.toLocaleString()}+`
                                  : `${tier.minQuantity.toLocaleString()}–${tier.maxQuantity.toLocaleString()}`)}
                              </td>
                              <td className="px-4 py-3 text-veyra-navy">
                                {formatCurrency(tier.unitPriceCents / 100, creditBook.currency)}
                              </td>
                              <td className="px-4 py-3 text-muted-foreground">
                                {tier.discountBps > 0 ? `${(tier.discountBps / 100).toFixed(1)}%` : '—'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </>
              ) : (
                <div className="rounded-2xl border border-dashed border-border bg-background p-8 text-center">
                  <h3 className="text-lg font-semibold text-veyra-navy">No credit packages are published yet</h3>
                  <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                    VEYRA does not invent credit prices. Packages appear here only when the Platform has an approved,
                    active price book for this region and currency.
                  </p>
                </div>
              )}
            </div>
          </section>

          <section aria-labelledby="usage-modes-title" className="border-t border-border bg-[#F7F8FC] py-12 md:py-16">
            <div className="mx-auto max-w-5xl px-5 lg:px-8">
              <div className="mb-8 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-veyra-indigo">
                  Four flexible ways to run AI
                </p>
                <h2 id="usage-modes-title" className="mt-3 text-2xl font-bold tracking-tight text-veyra-navy md:text-3xl">
                  Choose what fits your workflow and budget
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Subscription is completely standalone. Credits, Bring Your Own Key (BYOK), and Local AI give you flexible alternatives — with at most two options active together (such as Local AI + Credits, or Local AI + BYOK).
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <article className="rounded-xl border border-border bg-white p-5">
                  <p className="text-xs font-semibold text-veyra-indigo">Standalone</p>
                  <h3 className="mt-1 text-base font-bold text-veyra-navy">Subscription</h3>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    VEYRA-hosted AI included. No local model installation or external API key required.
                  </p>
                </article>
                <article className="rounded-xl border border-border bg-white p-5">
                  <p className="text-xs font-semibold text-veyra-indigo">Pay-as-you-go</p>
                  <h3 className="mt-1 text-base font-bold text-veyra-navy">Credits</h3>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    Buy credits in the quantity you need and spend them on VEYRA cloud inference. No recurring charge; packages appear only when the Platform publishes an approved price book.
                  </p>
                </article>
                <article className="rounded-xl border border-border bg-white p-5">
                  <p className="text-xs font-semibold text-veyra-indigo">Your account</p>
                  <h3 className="mt-1 text-base font-bold text-veyra-navy">Bring Your Own Key</h3>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    Connect a supported AI provider API key stored in OS-secured Desktop storage and pay your provider directly.
                  </p>
                </article>
                <article className="rounded-xl border border-border bg-white p-5">
                  <p className="text-xs font-semibold text-veyra-indigo">On your device</p>
                  <h3 className="mt-1 text-base font-bold text-veyra-navy">Local AI Models</h3>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    Download supported models onto compatible hardware for lower ongoing costs and offline operation where supported.
                  </p>
                </article>
              </div>
              <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-white">
                <div className="border-b border-border px-5 py-4">
                  <h3 className="text-sm font-bold text-veyra-navy">Permitted usage mode combinations</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Enforced authoritatively by the VEYRA Platform API across Website and Desktop.
                  </p>
                </div>
                <div className="grid divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700">Allowed</p>
                    <ul className="mt-3 space-y-2 text-xs text-veyra-navy">
                      <li>• Active Subscription (exclusive standalone mode)</li>
                      <li>• Cloud Credits only, BYOK only, or Local Models only</li>
                      <li>• Cloud Credits + BYOK</li>
                      <li>• Cloud Credits + Local Models</li>
                      <li>• BYOK + Local Models</li>
                    </ul>
                  </div>
                  <div className="bg-[#FDF8F8] p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-rose-700">Not allowed</p>
                    <ul className="mt-3 space-y-2 text-xs text-rose-950">
                      <li>• Credits + BYOK + Local Models simultaneously (max 2 non-subscription modes)</li>
                      <li>• Stacking an active Subscription with non-subscription mode combinations</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section aria-labelledby="pricing-faq-title" className="border-t border-border bg-white py-12 md:py-16">
            <div className="mx-auto max-w-5xl px-5 lg:px-8">
              <div className="mb-8 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-veyra-indigo">
                  Pricing questions
                </p>
                <h2 id="pricing-faq-title" className="mt-3 text-2xl font-bold tracking-tight text-veyra-navy md:text-3xl">
                  Clear answers without invented entitlements
                </h2>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {pricingFaqs.map((item) => (
                  <details key={item.question} className="group rounded-xl border border-border bg-white p-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-veyra-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                      {item.question}
                      <span aria-hidden="true" className="text-lg leading-none text-veyra-indigo transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section aria-labelledby="pricing-details-title" className="border-y border-border bg-secondary/40 py-10 md:py-12">
            <div className="mx-auto max-w-5xl px-5 lg:px-8">
              <div className="grid gap-4 md:grid-cols-2">
                <article className="rounded-xl border border-border bg-white p-5 sm:p-6">
                  <h2 id="pricing-details-title" className="font-semibold text-veyra-navy">Plan details</h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Included usage, maximum session duration and model usage rates are published by the Platform and shown on each plan card. Allowances are finite; a subscription is not unlimited cloud inference.
                  </p>
                  <Link href="/features" className="mt-4 inline-flex text-sm font-semibold text-veyra-indigo hover:text-veyra-violet">
                    Explore VEYRA features
                  </Link>
                </article>
                <article className="rounded-xl border border-[#D6CBFF] bg-[#F5F2FF] p-5 sm:p-6">
                  <h2 className="font-semibold text-veyra-navy">Cloud is one way to use VEYRA</h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Bring-your-own-provider and local modes are separate from VEYRA Cloud subscriptions. Provider charges and hardware requirements are separate.
                  </p>
                  <Link href="/ai-configuration" className="mt-4 inline-flex text-sm font-semibold text-veyra-indigo hover:text-veyra-violet">
                    Compare AI configuration modes
                  </Link>
                </article>
              </div>
            </div>
          </section>
      </main>
      <Footer />
    </div>
  );
}
