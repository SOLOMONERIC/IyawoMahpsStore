"use client";
import { Suspense, useEffect, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle, ArrowLeft, Printer } from "lucide-react";
import Link from "next/link";

function InvoicePage() {
  const searchParams = useSearchParams();
  const reference = searchParams.get("reference");
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const printRef = useRef(null);

  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "DAEMA'S ESSENCE";
  const storeEmail =
    process.env.NEXT_PUBLIC_STORE_EMAIL || "info@daemasessence.com";
  const storePhone = process.env.NEXT_PUBLIC_STORE_PHONE || "+234 000 000 0000";
  const storeAddress =
    process.env.NEXT_PUBLIC_STORE_ADDRESS || "Lagos, Nigeria";

  useEffect(() => {
    if (!reference) {
      setLoading(false);
      setError("No payment reference found");
      return;
    }

    fetch(`/api/session?reference=${reference}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error) setError(data.error);
        else setSession(data.session);
      })
      .catch(() => setError("Failed to load order details"))
      .finally(() => setLoading(false));
  }, [reference]);

  const handlePrint = () => globalThis.print();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin mx-auto mb-4" />
          <p className="text-mist/50 text-sm uppercase tracking-wider">
            Loading your order...
          </p>
        </div>
      </div>
    );
  }

  if (error || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <p className="font-display text-3xl font-light text-cream/50 mb-4">
            {error || "Order not found"}
          </p>
          <Link href="/" className="btn-gold">
            <span>Return to Store</span>
          </Link>
        </div>
      </div>
    );
  }

  const customer = session.customer_details;
  const lineItems = session.line_items?.data || [];
  const total = session.amount_total / 100;
  const currency = session.currency || "NGN";
  const orderDate = new Date(session.created * 1000).toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );
  const invoiceNo = `DE-${session.id.slice(-8).toUpperCase()}`;

  return (
    <div className="pt-24 pb-16 px-6 max-w-3xl mx-auto">
      {/* Success banner */}
      <div className="text-center mb-12 no-print">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-900/30 border border-emerald-400/30 mb-4">
          <CheckCircle size={28} className="text-emerald-400" />
        </div>
        <h1 className="font-display text-4xl font-light text-cream mb-2">
          Payment Successful
        </h1>
        <p className="text-mist/60 text-sm">
          Thank you,{" "}
          <span className="text-gold">
            {customer?.name || "valued customer"}
          </span>
          ! Your order is confirmed.
        </p>
      </div>

      {/* Invoice */}
      <div
        ref={printRef}
        className="print-invoice bg-charcoal/40 border border-white/10 rounded-sm overflow-hidden"
      >
        {/* Invoice header */}
        <div className="bg-obsidian/80 px-8 py-8 flex flex-col sm:flex-row justify-between gap-6 border-b border-white/8">
          <div>
            <h2 className="font-display text-3xl shimmer-text font-light tracking-[0.05em] mb-1">
              {storeName.toUpperCase()}
            </h2>
            <p className="text-xs text-mist/50 uppercase tracking-[0.15em]">
              Invoice
            </p>
          </div>
          <div className="text-right space-y-1">
            <p className="text-xs text-mist/50 uppercase tracking-[0.15em]">
              Invoice No.
            </p>
            <p className="font-mono text-gold text-sm">{invoiceNo}</p>
            <p className="text-xs text-mist/40 mt-2">{orderDate}</p>
          </div>
        </div>

        {/* Billed to / From */}
        <div className="px-8 py-6 grid grid-cols-1 sm:grid-cols-2 gap-6 border-b border-white/8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold/60 mb-3">
              Billed To
            </p>
            <p className="text-sm font-medium text-cream">
              {customer?.name || "—"}
            </p>
            <p className="text-sm text-mist/60">{customer?.email || "—"}</p>
            {customer?.phone && (
              <p className="text-sm text-mist/60">{customer.phone}</p>
            )}
            {customer?.address && (
              <p className="text-sm text-mist/60 mt-1">
                {[
                  customer.address.line1,
                  customer.address.city,
                  customer.address.country,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </p>
            )}
          </div>
          <div className="sm:text-right">
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold/60 mb-3">
              From
            </p>
            <p className="text-sm font-medium text-cream">{storeName}</p>
            <p className="text-sm text-mist/60">{storeEmail}</p>
            <p className="text-sm text-mist/60">{storePhone}</p>
            <p className="text-sm text-mist/60">{storeAddress}</p>
          </div>
        </div>

        {/* Line items */}
        <div className="px-8 py-6">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/8">
                <th className="text-left text-[11px] uppercase tracking-[0.18em] text-mist/40 pb-3 font-normal">
                  Item
                </th>
                <th className="text-center text-[11px] uppercase tracking-[0.18em] text-mist/40 pb-3 font-normal w-16">
                  Qty
                </th>
                <th className="text-right text-[11px] uppercase tracking-[0.18em] text-mist/40 pb-3 font-normal w-28">
                  Price
                </th>
                <th className="text-right text-[11px] uppercase tracking-[0.18em] text-mist/40 pb-3 font-normal w-28">
                  Total
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {lineItems.map((item, i) => {
                const prod = item.price?.product;
                const unitAmt = item.price?.unit_amount / 100;
                const lineTotal = unitAmt * item.quantity;
                const itemKey = item.id || `${item.description}-${i}`;
                return (
                  <tr key={itemKey} className="py-3">
                    <td className="py-4">
                      <p className="text-sm text-cream font-medium">
                        {prod?.name || item.description}
                      </p>
                      {prod?.description && (
                        <p className="text-xs text-mist/50 mt-0.5">
                          {prod.description}
                        </p>
                      )}
                    </td>
                    <td className="text-center text-sm text-mist/60 py-4">
                      {item.quantity}
                    </td>
                    <td className="text-right text-sm text-mist/60 py-4">
                      {currency} {unitAmt.toLocaleString()}
                    </td>
                    <td className="text-right text-sm text-cream py-4">
                      {currency} {lineTotal.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="px-8 py-6 border-t border-white/8 bg-obsidian/40">
          <div className="max-w-xs ml-auto space-y-2">
            <div className="flex justify-between text-sm text-mist/60">
              <span>Subtotal</span>
              <span>
                {currency} {(session.amount_subtotal / 100).toLocaleString()}
              </span>
            </div>
            {session.total_details?.amount_discount > 0 && (
              <div className="flex justify-between text-sm text-emerald-400">
                <span>Discount</span>
                <span>
                  - {currency}{" "}
                  {(
                    session.total_details.amount_discount / 100
                  ).toLocaleString()}
                </span>
              </div>
            )}
            {session.total_details?.amount_shipping > 0 && (
              <div className="flex justify-between text-sm text-mist/60">
                <span>Shipping</span>
                <span>
                  {currency}{" "}
                  {(
                    session.total_details.amount_shipping / 100
                  ).toLocaleString()}
                </span>
              </div>
            )}
            <div className="flex justify-between pt-3 border-t border-white/8">
              <span className="text-xs uppercase tracking-[0.15em] text-mist/60">
                Total Paid
              </span>
              <span className="font-display text-2xl shimmer-text">
                {currency} {total.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Payment status */}
        <div className="px-8 py-5 border-t border-white/8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs uppercase tracking-[0.15em] text-emerald-400">
              Paid
            </span>
          </div>
          <p className="text-[11px] text-mist/30 uppercase tracking-[0.1em]">
            Thank you for shopping with {storeName}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 mt-8 no-print">
        <button
          onClick={handlePrint}
          className="btn-gold flex items-center justify-center gap-2 flex-1"
        >
          <Printer size={15} />
          <span>Print / Save Invoice</span>
        </button>
        <Link
          href="/"
          className="btn-outline flex items-center justify-center gap-2 flex-1"
        >
          <ArrowLeft size={14} />
          Continue Shopping
        </Link>
      </div>

      <p className="text-center text-xs text-mist/30 mt-6 no-print">
        Order details are shown above. Please keep this page for your records.
      </p>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
        </div>
      }
    >
      <InvoicePage />
    </Suspense>
  );
}
