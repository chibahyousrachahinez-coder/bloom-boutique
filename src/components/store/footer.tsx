import Link from "next/link";
import Image from "next/image";
import { Heart, Rss, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

const paymentMethods = [
  { label: "VISA", bg: "bg-[#1a1f71]", text: "text-white" },
  { label: "MC", bg: "bg-[#eb001b]", text: "text-white" },
  { label: "AMEX", bg: "bg-[#007bc1]", text: "text-white" },
  { label: "PAYPAL", bg: "bg-[#003087]", text: "text-white" },
  { label: "APPLE PAY", bg: "bg-black", text: "text-white" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div className="sm:col-span-2 md:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="Bloom Boutique" width={36} height={36} className="rounded-full" />
              <span className="font-serif text-2xl gradient-text">Bloom Boutique</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Your destination for curated fashion and beauty. Discover products
              that make you feel confident, radiant, and uniquely you.
            </p>
            <div className="mt-5 flex gap-4">
              <a href="#" aria-label="Pinterest" className="text-muted-foreground hover:text-blush-dark transition-colors">
                <Heart className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Blog" className="text-muted-foreground hover:text-blush-dark transition-colors">
                <Rss className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Email" className="text-muted-foreground hover:text-blush-dark transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
            {/* Payment icons */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {paymentMethods.map((m) => (
                <span
                  key={m.label}
                  className={`rounded px-2 py-0.5 text-[10px] font-bold tracking-wide ${m.bg} ${m.text}`}
                >
                  {m.label}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-accent font-semibold text-foreground">Shop</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link href="/shop" className="hover:text-blush-dark transition-colors">All Products</Link></li>
              <li><Link href="/shop?category=makeup" className="hover:text-blush-dark transition-colors">Makeup</Link></li>
              <li><Link href="/shop?category=skincare" className="hover:text-blush-dark transition-colors">Skincare</Link></li>
              <li><Link href="/shop?category=fashion" className="hover:text-blush-dark transition-colors">Fashion</Link></li>
              <li><Link href="/shop?category=accessories" className="hover:text-blush-dark transition-colors">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-accent font-semibold text-foreground">Account</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link href="/login" className="hover:text-blush-dark transition-colors">Sign In</Link></li>
              <li><Link href="/dashboard" className="hover:text-blush-dark transition-colors">My Dashboard</Link></li>
              <li><Link href="/orders" className="hover:text-blush-dark transition-colors">Order History</Link></li>
              <li><Link href="/wishlist" className="hover:text-blush-dark transition-colors">Wishlist</Link></li>
              <li><Link href="/profile" className="hover:text-blush-dark transition-colors">Profile Settings</Link></li>
            </ul>
          </div>
        </div>

        <ScrollReveal className="mt-12">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 text-center">
            <h3 className="font-serif text-xl">Join our beauty circle</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Get exclusive offers and beauty tips delivered to your inbox.
            </p>
            <form className="mx-auto mt-4 flex max-w-md flex-col gap-2 sm:flex-row">
              <Input type="email" placeholder="Your email address" className="flex-1" />
              <Button type="submit" className="sm:w-auto">Subscribe</Button>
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
