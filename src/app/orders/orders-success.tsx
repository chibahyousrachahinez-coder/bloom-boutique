"use client";

import { useEffect } from "react";
import { useCartStore } from "@/store/cart-store";
import { trackEvent } from "@/lib/analytics";
import { CheckCircle } from "lucide-react";

export function OrdersSuccess() {
  const clearCart = useCartStore((s) => s.clearCart);

  useEffect(() => {
    clearCart();
    trackEvent("purchase", { currency: "USD" });
  }, [clearCart]);

  return (
    <div className="mb-8 flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 p-4">
      <CheckCircle className="h-5 w-5 text-green-600" />
      <p className="text-sm text-green-800">
        Payment successful! Your order has been confirmed.
      </p>
    </div>
  );
}
