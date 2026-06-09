"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { createCheckoutSession } from "@/actions/order-actions";
import { Loader2 } from "lucide-react";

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
        <p className="mt-4 text-muted-foreground">
          Please sign in to complete your purchase.
        </p>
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
        <p className="mt-2 text-muted-foreground">
          Review your order and proceed to secure payment
        </p>
      </ScrollReveal>

      <div className="mt-8 space-y-4">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between rounded-2xl border border-border bg-card p-4">
            <div>
              <p className="font-accent font-medium">{item.name}</p>
              <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
            </div>
            <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-border bg-card p-6">
        <div className="flex justify-between text-xl font-semibold">
          <span>Total</span>
          <span className="text-blush-dark">{formatPrice(totalPrice())}</span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          You&apos;ll be redirected to Stripe for secure payment
        </p>
        {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
        <Button
          className="mt-6 w-full"
          size="lg"
          onClick={handleCheckout}
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            "Pay with Stripe"
          )}
        </Button>
      </div>
    </div>
  );
}
