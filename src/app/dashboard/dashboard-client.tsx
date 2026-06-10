"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ProductCard } from "@/components/store/product-card";
import { useWishlistStore } from "@/store/wishlist-store";
import { updateProfile } from "@/actions/auth-actions";
import { formatPrice } from "@/lib/utils";
import {
  LayoutDashboard,
  ShoppingBag,
  Heart,
  User,
  Package,
  Star,
  ArrowRight,
  ShoppingCart,
} from "lucide-react";

type Order = {
  id: string;
  createdAt: Date;
  status: string;
  total: number;
  items: { id: string; name: string; quantity: number; price: number }[];
};

type WishlistProduct = {
  id: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice: number | null;
  images: string[];
  category: { name: string };
};

type Props = {
  userId: string;
  name: string;
  email: string;
  orders: Order[];
  wishlistProducts?: WishlistProduct[];
};

const statusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  PAID: "bg-green-100 text-green-800",
  SHIPPED: "bg-blue-100 text-blue-800",
  DELIVERED: "bg-emerald-100 text-emerald-800",
  CANCELLED: "bg-red-100 text-red-800",
};

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "profile", label: "Profile", icon: User },
];

export function DashboardClient({ userId, name, email, orders }: Props) {
  const [activeTab, setActiveTab] = useState("overview");
  const [profileSaved, setProfileSaved] = useState(false);
  const [wishlistProducts, setWishlistProducts] = useState<WishlistProduct[]>([]);
  const wishlistIds = useWishlistStore((s) => s.items);

  useEffect(() => {
    if (wishlistIds.length === 0) { setWishlistProducts([]); return; }
    fetch(`/api/products?ids=${wishlistIds.join(",")}`)
      .then((r) => r.json())
      .then(setWishlistProducts)
      .catch(() => {});
  }, [wishlistIds]);

  const totalSpent = orders
    .filter((o) => ["PAID", "SHIPPED", "DELIVERED"].includes(o.status))
    .reduce((sum, o) => sum + o.total, 0);

  const handleProfileSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.set("userId", userId);
    await updateProfile(formData);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">My Dashboard</h1>
          <p className="mt-1 text-muted-foreground">Welcome back, {name || email.split("@")[0]}!</p>
        </div>
        <Link href="/shop">
          <Button className="gap-2">
            <ShoppingCart className="h-4 w-4" />
            Continue Shopping
          </Button>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-2xl border border-border bg-card p-1.5 mb-8 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-1 min-w-[80px] items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "gradient-blush text-white shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              <Icon className="h-4 w-4 flex-shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-border bg-card p-4 text-center">
              <p className="font-serif text-2xl font-bold text-blush-dark">{orders.length}</p>
              <p className="mt-1 text-xs text-muted-foreground">Total Orders</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-4 text-center">
              <p className="font-serif text-2xl font-bold text-blush-dark">{formatPrice(totalSpent)}</p>
              <p className="mt-1 text-xs text-muted-foreground">Total Spent</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-4 text-center">
              <p className="font-serif text-2xl font-bold text-blush-dark">{wishlistIds.length}</p>
              <p className="mt-1 text-xs text-muted-foreground">Wishlist Items</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-4 text-center">
              <p className="font-serif text-2xl font-bold text-blush-dark">
                {orders.filter((o) => o.status === "DELIVERED").length}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Delivered</p>
            </div>
          </div>

          {/* Recent Orders */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-serif text-xl font-semibold">Recent Orders</h2>
              <button onClick={() => setActiveTab("orders")} className="flex items-center gap-1 text-sm text-blush-dark hover:underline">
                View all <ArrowRight className="h-3 w-3" />
              </button>
            </div>
            {orders.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card p-8 text-center">
                <Package className="mx-auto h-12 w-12 text-muted-foreground/30" />
                <p className="mt-3 text-muted-foreground">No orders yet</p>
                <Link href="/shop">
                  <Button className="mt-4" size="sm">Start Shopping</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {orders.slice(0, 3).map((order) => (
                  <div key={order.id} className="rounded-2xl border border-border bg-card p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-accent font-semibold text-sm">
                          Order #{order.id.slice(-8).toUpperCase()}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {format(new Date(order.createdAt), "MMM d, yyyy")}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${statusColors[order.status] ?? ""}`}>
                          {order.status}
                        </span>
                        <span className="font-semibold text-sm text-blush-dark">{formatPrice(order.total)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Wishlist preview */}
          {wishlistProducts.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-serif text-xl font-semibold">Saved Items</h2>
                <button onClick={() => setActiveTab("wishlist")} className="flex items-center gap-1 text-sm text-blush-dark hover:underline">
                  View all <ArrowRight className="h-3 w-3" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {wishlistProducts.slice(0, 4).map((p) => (
                  <Link key={p.id} href={`/product/${p.slug}`} className="group rounded-xl border border-border bg-card overflow-hidden hover:shadow-md transition-all">
                    <div className="relative aspect-square bg-muted">
                      <Image src={p.images[0] ?? ""} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="p-2">
                      <p className="text-xs font-medium truncate">{p.name}</p>
                      <p className="text-xs text-blush-dark font-semibold">{formatPrice(p.price)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === "orders" && (
        <div className="space-y-4">
          <h2 className="font-serif text-xl font-semibold">Order History</h2>
          {orders.length === 0 ? (
            <div className="rounded-2xl border border-border bg-card p-12 text-center">
              <ShoppingBag className="mx-auto h-16 w-16 text-muted-foreground/30" />
              <p className="mt-4 text-muted-foreground">No orders placed yet</p>
              <Link href="/shop">
                <Button className="mt-6">Shop Now</Button>
              </Link>
            </div>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="rounded-2xl border border-border bg-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <p className="font-accent font-semibold">
                      Order #{order.id.slice(-8).toUpperCase()}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(order.createdAt), "MMMM d, yyyy")}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[order.status] ?? ""}`}>
                      {order.status}
                    </span>
                    <span className="font-bold text-blush-dark">{formatPrice(order.total)}</span>
                  </div>
                </div>
                <ul className="space-y-2 border-t border-border pt-3">
                  {order.items.map((item) => (
                    <li key={item.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{item.name} <span className="text-foreground">×{item.quantity}</span></span>
                      <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </div>
      )}

      {/* Wishlist Tab */}
      {activeTab === "wishlist" && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl font-semibold">
              Wishlist <span className="text-muted-foreground text-base font-normal">({wishlistIds.length})</span>
            </h2>
            <Link href="/wishlist">
              <Button variant="outline" size="sm">Open full wishlist</Button>
            </Link>
          </div>
          {wishlistProducts.length === 0 ? (
            <div className="rounded-2xl border border-border bg-card p-12 text-center">
              <Heart className="mx-auto h-16 w-16 text-muted-foreground/30" />
              <p className="mt-4 text-muted-foreground">Your wishlist is empty</p>
              <Link href="/shop">
                <Button className="mt-6">Browse Products</Button>
              </Link>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {wishlistProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  id={p.id}
                  name={p.name}
                  slug={p.slug}
                  price={p.price}
                  compareAtPrice={p.compareAtPrice}
                  image={p.images[0] ?? ""}
                  category={p.category.name}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Profile Tab */}
      {activeTab === "profile" && (
        <div className="space-y-6">
          <h2 className="font-serif text-xl font-semibold">Profile Settings</h2>

          {/* Account Info Card */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-full gradient-blush">
                <span className="font-serif text-2xl font-bold text-white">
                  {(name || email)[0]?.toUpperCase()}
                </span>
              </div>
              <div>
                <p className="font-accent font-semibold text-lg">{name || "Set your name"}</p>
                <p className="text-sm text-muted-foreground">{email}</p>
              </div>
            </div>
            <form onSubmit={handleProfileSave} className="space-y-4">
              <div>
                <Label htmlFor="profile-name">Display Name</Label>
                <Input id="profile-name" name="name" defaultValue={name} className="mt-1.5" placeholder="Your display name" />
              </div>
              <div>
                <Label>Email Address</Label>
                <Input value={email} disabled className="mt-1.5 opacity-60" />
                <p className="mt-1 text-xs text-muted-foreground">Email cannot be changed here.</p>
              </div>
              <Button type="submit" className="gap-2">
                {profileSaved ? (
                  <>
                    <Star className="h-4 w-4" />
                    Saved!
                  </>
                ) : (
                  "Save Changes"
                )}
              </Button>
            </form>
          </div>

          {/* Quick Links */}
          <div className="grid gap-3 sm:grid-cols-2">
            <Link href="/orders" className="group rounded-2xl border border-border bg-card p-4 hover:border-blush/50 transition-colors">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-5 w-5 text-blush-dark" />
                <div>
                  <p className="font-accent font-medium text-sm">Order History</p>
                  <p className="text-xs text-muted-foreground">{orders.length} orders total</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground ml-auto group-hover:text-blush-dark transition-colors" />
              </div>
            </Link>
            <Link href="/wishlist" className="group rounded-2xl border border-border bg-card p-4 hover:border-blush/50 transition-colors">
              <div className="flex items-center gap-3">
                <Heart className="h-5 w-5 text-blush-dark" />
                <div>
                  <p className="font-accent font-medium text-sm">Wishlist</p>
                  <p className="text-xs text-muted-foreground">{wishlistIds.length} saved items</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground ml-auto group-hover:text-blush-dark transition-colors" />
              </div>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
