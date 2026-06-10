"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import NextImage from "next/image";
import {
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { CartDrawer } from "@/components/store/cart-drawer";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=makeup", label: "Makeup" },
  { href: "/shop?category=skincare", label: "Skincare" },
  { href: "/shop?category=fashion", label: "Fashion" },
  { href: "/shop?category=accessories", label: "Accessories" },
];

export function Navbar() {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems());
  const wishlistCount = useWishlistStore((s) => s.items.length);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <NextImage src="/logo.png" alt="Bloom Boutique" width={40} height={40} className="rounded-full" />
            <span className="font-serif text-xl font-semibold gradient-text hidden sm:block">
              Bloom Boutique
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-accent text-sm text-muted-foreground transition-colors hover:text-blush-dark"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/wishlist">
              <Button variant="ghost" size="icon" className="relative">
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-blush text-[10px] text-white">
                    {wishlistCount}
                  </span>
                )}
              </Button>
            </Link>

            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-blush text-[10px] text-white">
                  {totalItems}
                </span>
              )}
            </Button>

            {session ? (
              <div className="hidden items-center gap-2 sm:flex">
                {session.user.role === "ADMIN" && (
                  <Link href="/admin">
                    <Button variant="outline" size="sm">
                      Admin
                    </Button>
                  </Link>
                )}
                <Link href="/dashboard">
                  <Button variant="ghost" size="icon" title="My Dashboard">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={() => signOut()}>
                  Sign out
                </Button>
              </div>
            ) : (
              <Link href="/login" className="hidden sm:block">
                <Button variant="outline" size="sm">
                  Sign in
                </Button>
              </Link>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-border bg-background px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-accent text-sm text-muted-foreground hover:text-blush-dark"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="my-1 border-t border-border" />
              {session ? (
                <>
                  <Link href="/dashboard" className="font-accent text-sm text-muted-foreground hover:text-blush-dark" onClick={() => setMobileOpen(false)}>
                    My Dashboard
                  </Link>
                  <Link href="/orders" className="font-accent text-sm text-muted-foreground hover:text-blush-dark" onClick={() => setMobileOpen(false)}>
                    My Orders
                  </Link>
                  {session.user.role === "ADMIN" && (
                    <Link href="/admin" className="font-accent text-sm text-muted-foreground hover:text-blush-dark" onClick={() => setMobileOpen(false)}>
                      Admin Panel
                    </Link>
                  )}
                  <Button variant="outline" size="sm" className="w-full mt-1" onClick={() => { signOut(); setMobileOpen(false); }}>
                    Sign out
                  </Button>
                </>
              ) : (
                <Link href="/login" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" size="sm" className="w-full">
                    Sign in
                  </Button>
                </Link>
              )}
            </nav>
          </div>
        )}
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
