'use client';

import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/components/auth/auth-provider';
import { VeyraPlatformClient } from '@/services/platform/client';
import { userFriendlyMessage, isAuthError, isPermissionError } from '@/services/platform/errors';
import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCw, Shield } from 'lucide-react';

const panel = 'rounded-xl border border-[#E2E5EF] bg-white shadow-[0_12px_36px_-28px_rgba(24,32,68,0.34)]';
const field = 'mt-1 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100';
const label = 'block text-xs font-semibold uppercase tracking-[0.08em] text-slate-500';

type Row = Record<string, any>;

const inputNumber = (value: string, fallback = 0) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const emptyDraft = {
  region: 'ZA', currency: 'ZAR', name: '', baseUnitPriceCents: '', minQuantity: '1',
  maxQuantity: '1000', quantityStep: '1', bulkThreshold: '', bulkDiscountBps: '', presetQuantities: '1,3,5,8,15',
};

export default function AdminPricing() {
  const { session, client, logout } = useAuth();
  const [books, setBooks] = useState<Row[]>([]);
  const [plans, setPlans] = useState<Row[]>([]);
  const [audit, setAudit] = useState<Row[]>([]);
  const [preview, setPreview] = useState<Row | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const [draft, setDraft] = useState({ ...emptyDraft });
  const [editingBookId, setEditingBookId] = useState<string | null>(null);
  const [planForm, setPlanForm] = useState({
    planId: '', billingInterval: 'monthly', priceCents: '', currency: 'ZAR', region: 'ZA',
    maxSessionSeconds: '', includedUsageSeconds: '', creditsPurchasable: true,
  });
  const [previewForm, setPreviewForm] = useState({ priceBookId: '', country: 'ZA', currency: 'ZAR' });

  const handleError = useCallback(async (err: any) => {
    if (isPermissionError(err)) setPermissionError('Billing or admin role required for commercial configuration.');
    else if (isAuthError(err)) await logout();
    else setError(userFriendlyMessage(err));
  }, [logout]);

  const load = useCallback(async () => {
    if (!client || !session?.accessToken) { setLoading(false); return; }
    const c = client as VeyraPlatformClient;
    setLoading(true); setError(null); setPermissionError(null);
    try {
      const [bookResult, planResult, auditResult] = await Promise.allSettled([
        c.adminListPriceBooks(),
        c.listPlans(),
        c.adminListPricingAudit(),
      ]);
      if (bookResult.status === 'fulfilled' && bookResult.value.ok) {
        setBooks(bookResult.value.priceBooks ?? []);
        if (!previewForm.priceBookId && bookResult.value.priceBooks?.length) {
          const firstBook = bookResult.value.priceBooks?.[0];
          if (firstBook?.id) setPreviewForm((current) => ({ ...current, priceBookId: firstBook.id }));
        }
      } else if (bookResult.status === 'rejected') await handleError(bookResult.reason);
      if (planResult.status === 'fulfilled' && planResult.value.ok) {
        const list = (planResult.value as any).plans ?? [];
        setPlans(list);
        if (!planForm.planId && list.length) setPlanForm((current) => ({ ...current, planId: list[0].id }));
      }
      if (auditResult.status === 'fulfilled' && auditResult.value.ok) setAudit(auditResult.value.auditEvents ?? []);
    } finally { setLoading(false); }
  }, [client, session?.accessToken, handleError, previewForm.priceBookId, planForm.planId]);

  useEffect(() => { void load(); }, [load]);

  const run = async (action: () => Promise<unknown>, success: string) => {
    setBusy(true); setError(null); setMessage(null);
    try {
      await action();
      setMessage(success);
      await load();
    } catch (err: any) { await handleError(err); }
    finally { setBusy(false); }
  };

  if (!session) return null;

  if (permissionError) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-amber-50/70 p-10 text-center">
        <Shield className="mx-auto mb-4 h-10 w-10 text-amber-600" />
        <h2 className="mb-2 text-xl font-bold text-[#182044]">Billing authorization required</h2>
        <p className="text-sm text-[#4E5A7E]">{permissionError}</p>
      </div>
    );
  }

  const c = client as VeyraPlatformClient;
  const minQty = inputNumber(draft.minQuantity, 1);
  const maxQty = inputNumber(draft.maxQuantity, 1000);
  const threshold = inputNumber(draft.bulkThreshold, maxQty + 1);
  const tiers = threshold > minQty && threshold <= maxQty
    ? [
        { minQuantity: minQty, maxQuantity: threshold - 1, unitDiscountBps: 0 },
        { minQuantity: threshold, maxQuantity: null, unitDiscountBps: inputNumber(draft.bulkDiscountBps, 0) },
      ]
    : [{ minQuantity: minQty, maxQuantity: maxQty, unitDiscountBps: 0 }];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.14em] text-[#6b4fe0]">Commercial control</p>
          <h1 className="mt-2 text-[28px] font-bold tracking-tight text-[#182044] sm:text-[32px]">Pricing &amp; entitlements</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[#4E5A7E]">
            Configure regional price books, subscription prices, usage allowances and credit packages. Every change is
            authorized by the Platform and recorded in the pricing audit trail. No published change alters an existing
            checkout intent or paid period.
          </p>
        </div>
        <Button variant="outline" onClick={() => void load()} disabled={busy || loading}>
          <RefreshCw size={15} className="mr-2" />Refresh
        </Button>
      </div>
      {error && <div role="alert" className="flex gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"><AlertCircle size={18} className="shrink-0" />{error}</div>}
      {message && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">{message}</p>}

      <section className={`${panel} p-5 sm:p-6`}>
        <h2 className="text-lg font-bold text-[#182044]">Regional credit price books</h2>
        <p className="mt-1 text-sm text-[#4E5A7E]">Drafts are inactive until published. Publication validates tier relationships first.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3 lg:grid-cols-4">
          <label className={label}>Country / region<input className={field} value={draft.region} maxLength={2} onChange={(e) => setDraft({ ...draft, region: e.target.value.toUpperCase() })} /></label>
          <label className={label}>Currency<input className={field} value={draft.currency} maxLength={3} onChange={(e) => setDraft({ ...draft, currency: e.target.value.toUpperCase() })} /></label>
          <label className={label}>Book name<input className={field} value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="e.g. South Africa credit book" /></label>
          <label className={label}>Base unit price (minor units)<input className={field} type="number" min={1} value={draft.baseUnitPriceCents} onChange={(e) => setDraft({ ...draft, baseUnitPriceCents: e.target.value })} /></label>
          <label className={label}>Min quantity<input className={field} type="number" min={1} value={draft.minQuantity} onChange={(e) => setDraft({ ...draft, minQuantity: e.target.value })} /></label>
          <label className={label}>Max quantity<input className={field} type="number" min={1} value={draft.maxQuantity} onChange={(e) => setDraft({ ...draft, maxQuantity: e.target.value })} /></label>
          <label className={label}>Quantity step<input className={field} type="number" min={1} value={draft.quantityStep} onChange={(e) => setDraft({ ...draft, quantityStep: e.target.value })} /></label>
          <label className={label}>Bulk threshold<input className={field} type="number" min={1} value={draft.bulkThreshold} onChange={(e) => setDraft({ ...draft, bulkThreshold: e.target.value })} placeholder={String(maxQty + 1)} /></label>
          <label className={label}>Bulk discount (bps)<input className={field} type="number" min={0} max={9999} value={draft.bulkDiscountBps} onChange={(e) => setDraft({ ...draft, bulkDiscountBps: e.target.value })} /></label>
          <label className={label}>Preset quantities<input className={field} value={draft.presetQuantities} onChange={(e) => setDraft({ ...draft, presetQuantities: e.target.value })} /></label>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button disabled={busy || !draft.baseUnitPriceCents || (!editingBookId && !draft.name)} onClick={() => void run(async () => {
            if (editingBookId) {
              await c.adminUpdatePriceBook(editingBookId, {
                ...(draft.name ? { name: draft.name } : {}),
                baseUnitPriceCents: inputNumber(draft.baseUnitPriceCents),
                minQuantity: minQty,
                maxQuantity: maxQty,
                quantityStep: inputNumber(draft.quantityStep, 1),
              });
              setEditingBookId(null);
              setDraft({ ...emptyDraft });
              return;
            }

            const quantities = draft.presetQuantities.split(',').map((q) => inputNumber(q.trim(), 0)).filter((q) => q >= minQty && q <= maxQty);
            await c.adminCreatePriceBook({
              region: draft.region, currency: draft.currency, name: draft.name,
              baseUnitPriceCents: inputNumber(draft.baseUnitPriceCents), minQuantity: minQty,
              maxQuantity: maxQty, quantityStep: inputNumber(draft.quantityStep, 1), tiers,
              presets: quantities.map((quantity) => ({ quantity })),
            });
            setDraft({ ...emptyDraft });
          }, editingBookId ? 'Price book updated.' : 'Draft price book created. Preview it before publishing.')}>
            {editingBookId ? 'Save price book changes' : 'Create draft price book'}
          </Button>
          {editingBookId && (
            <Button variant="outline" disabled={busy} onClick={() => {
              setEditingBookId(null);
              setDraft({ ...emptyDraft });
            }}>Cancel edit</Button>
          )}
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <caption className="sr-only">Configured price books</caption>
            <thead className="bg-[#F7F8FC] text-xs uppercase tracking-wide text-slate-500">
              <tr><th className="px-3 py-2.5">Region</th><th className="px-3 py-2.5">Currency</th><th className="px-3 py-2.5">Version</th><th className="px-3 py-2.5">Status</th><th className="px-3 py-2.5">Actions</th></tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.id} className="border-t border-slate-100">
                  <td className="px-3 py-2.5">{book.region}</td><td className="px-3 py-2.5">{book.currency}</td>
                  <td className="px-3 py-2.5">{book.version}</td>
                  <td className="px-3 py-2.5">{book.is_active ? 'Published' : 'Draft'}</td>
                  <td className="px-3 py-2.5">
                    <div className="flex flex-wrap gap-2">
                      <Button size="sm" variant="outline" disabled={busy} onClick={() => {
                        setEditingBookId(book.id);
                        setDraft({
                          region: book.region ?? '',
                          currency: book.currency ?? '',
                          name: book.name ?? '',
                          baseUnitPriceCents: String(book.base_unit_price_cents ?? ''),
                          minQuantity: String(book.min_quantity ?? 1),
                          maxQuantity: String(book.max_quantity ?? 1000),
                          quantityStep: String(book.quantity_step ?? 1),
                          bulkThreshold: '',
                          bulkDiscountBps: '',
                          presetQuantities: (book.credit_package_presets ?? [])
                            .map((preset: Row) => preset.quantity)
                            .join(','),
                        });
                      }}>Edit</Button>
                      <Button size="sm" variant="outline" disabled={busy} onClick={() => setPreviewForm({ priceBookId: book.id, country: book.region, currency: book.currency })}>Preview</Button>
                      {!book.is_active && <Button size="sm" disabled={busy} onClick={() => void run(() => c.adminPublishPriceBook(book.id), 'Price book published.')}>Publish</Button>}
                      {book.is_active && <Button size="sm" variant="outline" disabled={busy} onClick={() => void run(() => c.adminArchivePriceBook(book.id), 'Price book archived.')}>Archive</Button>}
                    </div>
                  </td>
                </tr>
              ))}
              {!books.length && <tr><td colSpan={5} className="px-3 py-6 text-center text-slate-500">No price books configured yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <section className={`${panel} p-5 sm:p-6`}>
        <h2 className="text-lg font-bold text-[#182044]">Plan prices &amp; allowances</h2>
        <p className="mt-1 text-sm text-[#4E5A7E]">Weekly, monthly and annual relationships are validated server-side before a price is accepted.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3 lg:grid-cols-4">
          <label className={label}>Plan<select className={field} value={planForm.planId} onChange={(e) => setPlanForm({ ...planForm, planId: e.target.value })}>{plans.map((plan) => <option key={plan.id} value={plan.id}>{plan.name}</option>)}</select></label>
          <label className={label}>Billing interval<select className={field} value={planForm.billingInterval} onChange={(e) => setPlanForm({ ...planForm, billingInterval: e.target.value })}><option value="weekly">Weekly</option><option value="monthly">Monthly</option><option value="yearly">Annual</option></select></label>
          <label className={label}>Price (minor units)<input className={field} type="number" min={1} value={planForm.priceCents} onChange={(e) => setPlanForm({ ...planForm, priceCents: e.target.value })} /></label>
          <label className={label}>Currency<input className={field} maxLength={3} value={planForm.currency} onChange={(e) => setPlanForm({ ...planForm, currency: e.target.value.toUpperCase() })} /></label>
          <label className={label}>Region<input className={field} maxLength={2} value={planForm.region} onChange={(e) => setPlanForm({ ...planForm, region: e.target.value.toUpperCase() })} /></label>
          <label className={label}>Max session (seconds)<input className={field} type="number" min={1} value={planForm.maxSessionSeconds} onChange={(e) => setPlanForm({ ...planForm, maxSessionSeconds: e.target.value })} /></label>
          <label className={label}>Included usage (seconds)<input className={field} type="number" min={1} value={planForm.includedUsageSeconds} onChange={(e) => setPlanForm({ ...planForm, includedUsageSeconds: e.target.value })} /></label>
          <label className={label}>Additional credits<select className={field} value={planForm.creditsPurchasable ? 'yes' : 'no'} onChange={(e) => setPlanForm({ ...planForm, creditsPurchasable: e.target.value === 'yes' })}><option value="yes">Allowed</option><option value="no">Not allowed</option></select></label>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button disabled={busy || !planForm.planId || !planForm.priceCents} onClick={() => void run(() => c.adminUpdatePlanPrice(planForm.planId, {
            billingInterval: planForm.billingInterval as 'weekly' | 'monthly' | 'yearly',
            priceCents: inputNumber(planForm.priceCents), currency: planForm.currency, region: planForm.region,
          }), 'Plan price saved.')}>Save price</Button>
          <Button variant="outline" disabled={busy || !planForm.planId || !planForm.includedUsageSeconds} onClick={() => void run(() => c.adminUpdatePlanAllowance(planForm.planId, {
            maxSessionSeconds: planForm.maxSessionSeconds ? inputNumber(planForm.maxSessionSeconds) : null,
            includedUsageSeconds: inputNumber(planForm.includedUsageSeconds),
            creditsPurchasable: planForm.creditsPurchasable,
          }), 'Plan allowance saved.')}>Save allowance</Button>
        </div>
      </section>

      <section className={`${panel} p-5 sm:p-6`}>
        <h2 className="text-lg font-bold text-[#182044]">Customer preview</h2>
        <p className="mt-1 text-sm text-[#4E5A7E]">Preview is draft-safe: it never activates a book or changes a checkout.</p>
        <div className="mt-5 flex flex-wrap items-end gap-3">
          <label className={label}>Price book<select className={field} value={previewForm.priceBookId} onChange={(e) => setPreviewForm({ ...previewForm, priceBookId: e.target.value })}>{books.map((book) => <option key={book.id} value={book.id}>{book.region} {book.currency} v{book.version}</option>)}</select></label>
          <label className={label}>Country<input className={field} maxLength={2} value={previewForm.country} onChange={(e) => setPreviewForm({ ...previewForm, country: e.target.value.toUpperCase() })} /></label>
          <label className={label}>Currency<input className={field} maxLength={3} value={previewForm.currency} onChange={(e) => setPreviewForm({ ...previewForm, currency: e.target.value.toUpperCase() })} /></label>
          <Button disabled={busy || !previewForm.priceBookId} onClick={() => void run(async () => {
            const result = await c.adminPreviewPriceBook(previewForm.priceBookId, previewForm.country, previewForm.currency);
            setPreview(result);
          }, 'Preview generated.')}>Generate preview</Button>
        </div>
        {preview && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-[#F7F8FC] p-4 text-sm">
            {!preview.valid ? <p className="text-rose-800">{preview.reason}</p> : <>
              <p className="font-semibold text-[#182044]">{preview.country} — {preview.currency} · price book v{preview.priceBookVersion}</p>
              <p className="mt-1 text-xs text-slate-500">Preview only. Checkout is disabled for this view.</p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[560px] text-left">
                  <caption className="sr-only">Previewed credit packages</caption>
                  <thead className="bg-white text-xs uppercase text-slate-500"><tr><th className="px-3 py-2">Quantity</th><th className="px-3 py-2">Total</th><th className="px-3 py-2">Unit</th></tr></thead>
                  <tbody>{(preview.priceBook?.presets ?? []).map((preset: Row) => (
                    <tr key={preset.quantity} className="border-t border-slate-100"><td className="px-3 py-2">{preset.quantity}</td><td className="px-3 py-2">{preset.totalCents}</td><td className="px-3 py-2">{preset.unitPriceCents}</td></tr>
                  ))}</tbody>
                </table>
              </div>
              <p className="mt-4 font-semibold text-[#182044]">Published plan offers</p>
              <ul className="mt-2 space-y-1">{(preview.plans ?? []).map((offer: Row) => (
                <li key={`${offer.planId}:${offer.billingInterval}`} className="text-slate-600">{offer.planName} · {offer.billingInterval} · {offer.amountCents} {offer.currency} · {offer.includedUsageSeconds ?? '—'}s included</li>
              ))}</ul>
            </>}
          </div>
        )}
      </section>

      <section className={`${panel} p-5 sm:p-6`}>
        <h2 className="text-lg font-bold text-[#182044]">Pricing audit trail</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <caption className="sr-only">Pricing changes</caption>
            <thead className="bg-[#F7F8FC] text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-3 py-2.5">When</th><th className="px-3 py-2.5">Action</th><th className="px-3 py-2.5">Target</th><th className="px-3 py-2.5">Region / currency</th><th className="px-3 py-2.5">Reason</th></tr></thead>
            <tbody>{audit.map((event) => (
              <tr key={event.id} className="border-t border-slate-100">
                <td className="px-3 py-2.5">{event.created_at ? new Date(event.created_at).toLocaleString() : '—'}</td>
                <td className="px-3 py-2.5">{event.action}</td><td className="px-3 py-2.5">{event.target_type}</td>
                <td className="px-3 py-2.5">{event.region ?? '—'} / {event.currency ?? '—'}</td>
                <td className="px-3 py-2.5">{event.reason ?? '—'}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
