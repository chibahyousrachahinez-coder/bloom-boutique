"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { createCheckoutSession } from "@/actions/order-actions";
import { Loader2, Lock, ShieldCheck } from "lucide-react";

function PaymentBadge({ label, color }: { label: string; color: string }) {
  return (
    <span className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-bold tracking-wide ${color}`}>
      {label}
    </span>
  );
}

export default function CheckoutPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { items, totalPrice } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (status === "loading") {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blush" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold">Sign in to checkout</h1>
        <p className="mt-4 text-muted-foreground">Please sign in to complete your purchase.</p>
        <Link href="/login?callbackUrl=/checkout">
          <Button className="mt-6">Sign In</Button>
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    router.push("/cart");
    return null;
  }

  const handleCheckout = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await createCheckoutSession(items);
      if (result?.url) {
        window.location.href = result.url;
      } else if (result?.error) {
        setError(result.error);
      }
    } catch {
      setError("Checkout failed. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <ScrollReveal>
        <h1 className="font-serif text-4xl font-bold">Checkout</h1>
        <p className="mt-2 text-muted-foreground">Review your order and proceed to secure payment</p>
      </ScrollReveal>

      {/* Order Summary */}
      <div className="mt-8 space-y-3">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4">
            <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl bg-muted">
              <Image src={item.image} alt={item.name} fill className="object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-accent font-medium truncate">{item.name}</p>
              <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
            </div>
            <p className="font-medium text-blush-dark flex-shrink-0">{formatPrice(item.price * item.quantity)}</p>
          </div>
        ))}
      </div>

      {/* Total & Payment */}
      <div className="mt-6 rounded-2xl border border-border bg-card p-6">
        <div className="flex justify-between text-xl font-semibold">
          <span>Total</span>
          <span className="text-blush-dark">{formatPrice(totalPrice())}</span>
        </div>

        {/* Accepted payment methods */}
        <div className="mt-4 space-y-2">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Accepted payments</p>
          <div className="flex flex-wrap gap-2">
            <PaymentBadge label="VISA" color="bg-[#1a1f71] text-white" />
            <PaymentBadge label="MASTERCARD" color="bg-[#eb001b] text-white" />
            <PaymentBadge label="AMEX" color="bg-[#007bc1] text-white" />
            <PaymentBadge label="PAYPAL" color="bg-[#003087] text-white" />
            <PaymentBadge label="APPLE PAY" color="bg-black text-white" />
            <PaymentBadge label="GOOGLE PAY" color="bg-white text-black border border-border" />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl bg-secondary/50 px-4 py-3">
          <ShieldCheck className="h-4 w-4 text-blush-dark flex-shrink-0" />
          <p className="text-xs text-muted-foreground">
            Secured by Stripe. Pay with card, PayPal, Apple Pay or Google Pay.
          </p>
        </div>

        {error && <p className="mt-3 text-sm text-red-500">{error}</p>}

        <Button
          className="mt-5 w-full gap-2"
          size="lg"
          onClick={handleCheckout}
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Redirecting to payment...
            </>
          ) : (
            <>
              <Lock className="h-4 w-4" />
              Secure Checkout — {formatPrice(totalPrice())}
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
