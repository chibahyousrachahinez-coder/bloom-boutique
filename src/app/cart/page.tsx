"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalPrice, totalItems } = useCartStore();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <ScrollReveal>
        <h1 className="font-serif text-4xl font-bold">Shopping Bag</h1>
        <p className="mt-2 text-muted-foreground">
          {totalItems()} {totalItems() === 1 ? "item" : "items"}
        </p>
      </ScrollReveal>

      {items.length === 0 ? (
        <div className="py-20 text-center">
          <ShoppingBag className="mx-auto h-16 w-16 text-muted-foreground/30" />
          <p className="mt-4 text-muted-foreground">Your bag is empty</p>
          <Link href="/shop">
            <Button className="mt-6">Continue Shopping</Button>
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-8 divide-y divide-border">
            {items.map((item) => (
              <li key={item.id} className="flex gap-4 py-6">
                <Link href={`/product/${item.slug}`} className="relative h-28 w-28 flex-shrink-0 overflow-hidden rounded-xl bg-muted">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </Link>
                <div className="flex flex-1 flex-col">
                  <Link href={`/product/${item.slug}`}>
                    <h3 className="font-accent font-medium hover:text-blush-dark">{item.name}</h3>
                  </Link>
                  <p className="mt-1 text-blush-dark">{formatPrice(item.price)}</p>
                  <div className="mt-auto flex items-center gap-3">
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-6 text-center text-sm">{item.quantity}</span>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <Plus className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="icon" className="ml-auto" onClick={() => removeItem(item.id)}>
                      <Trash2 className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </div>
                </div>
                <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl border border-border bg-card p-6">
            <div className="flex justify-between text-lg font-semibold">
              <span>Subtotal</span>
              <span className="text-blush-dark">{formatPrice(totalPrice())}</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">Shipping & taxes calculated at checkout</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {["VISA", "MC", "AMEX", "PAYPAL"].map((m) => (
                <span key={m} className="rounded border border-border px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
                  {m}
                </span>
              ))}
            </div>
            <Link
              href="/checkout"
              onClick={() => trackEvent("begin_checkout", { currency: "USD", value: totalPrice() })}
            >
              <Button className="mt-5 w-full" size="lg">
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
