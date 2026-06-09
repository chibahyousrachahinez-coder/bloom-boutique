import Link from "next/link";
import { Heart, Rss, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="font-serif text-2xl gradient-text">
              Bloom Boutique
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Your destination for curated fashion and beauty. Discover products
              that make you feel confident, radiant, and uniquely you.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-blush-dark transition-colors">
                <Heart className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-blush-dark transition-colors">
                <Rss className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-blush-dark transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-accent font-semibold text-foreground">Shop</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link href="/shop" className="hover:text-blush-dark">All Products</Link></li>
              <li><Link href="/shop?category=makeup" className="hover:text-blush-dark">Makeup</Link></li>
              <li><Link href="/shop?category=skincare" className="hover:text-blush-dark">Skincare</Link></li>
              <li><Link href="/shop?category=fashion" className="hover:text-blush-dark">Fashion</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-accent font-semibold text-foreground">Account</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link href="/login" className="hover:text-blush-dark">Sign In</Link></li>
              <li><Link href="/profile" className="hover:text-blush-dark">My Profile</Link></li>
              <li><Link href="/orders" className="hover:text-blush-dark">Order History</Link></li>
              <li><Link href="/wishlist" className="hover:text-blush-dark">Wishlist</Link></li>
            </ul>
          </div>
        </div>

        <ScrollReveal className="mt-12">
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <h3 className="font-serif text-xl">Join our beauty circle</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Get exclusive offers and beauty tips delivered to your inbox.
            </p>
            <form className="mx-auto mt-4 flex max-w-md gap-2">
              <Input type="email" placeholder="Your email address" className="flex-1" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </ScrollReveal>

        <p className="mt-12 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Bloom Boutique. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
