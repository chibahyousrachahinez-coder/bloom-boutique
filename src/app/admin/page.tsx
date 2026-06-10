import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { getAdminStats, getAllOrders } from "@/actions/order-actions";
import { formatPrice } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import {
  Package,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  LayoutDashboard,
  Settings,
  Star,
  ArrowRight,
  Users,
} from "lucide-react";

export const metadata = { title: "Admin Dashboard — Bloom Boutique" };

const statusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  PAID: "bg-green-100 text-green-800",
  SHIPPED: "bg-blue-100 text-blue-800",
  DELIVERED: "bg-emerald-100 text-emerald-800",
  CANCELLED: "bg-red-100 text-red-800",
};

export default async function AdminPage() {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") redirect("/");

  const [stats, recentOrders] = await Promise.all([
    getAdminStats().catch(() => ({
      totalOrders: 0,
      totalRevenue: 0,
      productCount: 0,
      ordersToday: 0,
      topProducts: [],
    })),
    getAllOrders().catch(() => []),
  ]);

  const latest = recentOrders.slice(0, 8);

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <div className="border-b border-border bg-card/50">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-blush">
                <LayoutDashboard className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="font-serif text-2xl font-bold">Admin Dashboard</h1>
                <p className="text-sm text-muted-foreground">Welcome back, {session.user?.name ?? "Admin"}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/admin/products">
                <Button variant="outline" size="sm" className="gap-2">
                  <Package className="h-4 w-4" />
                  Products
                </Button>
              </Link>
              <Link href="/admin/orders">
                <Button variant="outline" size="sm" className="gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  Orders
                </Button>
              </Link>
              <Link href="/">
                <Button variant="ghost" size="sm" className="gap-2">
                  View Store
                  <ArrowRight className="h-3 w-3" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          <Card className="border-border/60 bg-gradient-to-br from-blush/10 to-rose-50/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-blush">
                <DollarSign className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-blush-dark">{formatPrice(stats.totalRevenue)}</p>
              <p className="mt-1 text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>

          <Card className="border-border/60">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Orders</CardTitle>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100">
                <ShoppingCart className="h-4 w-4 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.totalOrders}</p>
              <p className="mt-1 text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>

          <Card className="border-border/60">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Orders Today</CardTitle>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100">
                <TrendingUp className="h-4 w-4 text-green-600" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.ordersToday}</p>
              <p className="mt-1 text-xs text-muted-foreground">Today</p>
            </CardContent>
          </Card>

          <Card className="border-border/60">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Products</CardTitle>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100">
                <Package className="h-4 w-4 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.productCount}</p>
              <p className="mt-1 text-xs text-muted-foreground">Active listings</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Link href="/admin/products" className="group rounded-2xl border border-border bg-card p-5 hover:border-blush/50 hover:shadow-md transition-all">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 group-hover:bg-blush/20 transition-colors">
                <Package className="h-5 w-5 text-purple-600 group-hover:text-blush-dark" />
              </div>
              <div>
                <p className="font-accent font-semibold">Manage Products</p>
                <p className="text-xs text-muted-foreground">Add, edit, or remove listings</p>
              </div>
            </div>
          </Link>

          <Link href="/admin/orders" className="group rounded-2xl border border-border bg-card p-5 hover:border-blush/50 hover:shadow-md transition-all">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 group-hover:bg-blush/20 transition-colors">
                <ShoppingCart className="h-5 w-5 text-blue-600 group-hover:text-blush-dark" />
              </div>
              <div>
                <p className="font-accent font-semibold">Manage Orders</p>
                <p className="text-xs text-muted-foreground">View & update order status</p>
              </div>
            </div>
          </Link>

          <div className="group rounded-2xl border border-border bg-card p-5 opacity-60 cursor-not-allowed">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100">
                <Users className="h-5 w-5 text-gray-500" />
              </div>
              <div>
                <p className="font-accent font-semibold">Customers</p>
                <p className="text-xs text-muted-foreground">Coming soon</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Recent Orders */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl font-bold">Recent Orders</h2>
              <Link href="/admin/orders">
                <Button variant="ghost" size="sm" className="gap-1 text-blush-dark">
                  View all <ArrowRight className="h-3 w-3" />
                </Button>
              </Link>
            </div>
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              {latest.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">No orders yet.</div>
              ) : (
                <div className="divide-y divide-border">
                  {latest.map((order) => (
                    <div key={order.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                      <div className="min-w-0">
                        <p className="font-accent text-sm font-semibold truncate">
                          #{order.id.slice(-8).toUpperCase()}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {order.user?.name ?? order.user?.email ?? "Guest"} · {format(new Date(order.createdAt), "MMM d")}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${statusColors[order.status] ?? "bg-gray-100 text-gray-700"}`}>
                          {order.status}
                        </span>
                        <span className="text-sm font-semibold text-blush-dark">{formatPrice(order.total)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Top Products */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Star className="h-4 w-4 text-blush-dark" />
              <h2 className="font-serif text-xl font-bold">Top Products</h2>
            </div>
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              {stats.topProducts.length === 0 ? (
                <div className="p-6 text-center text-sm text-muted-foreground">No sales data yet.</div>
              ) : (
                <div className="divide-y divide-border">
                  {stats.topProducts.map((p, i) => (
                    <div key={p.productId} className="flex items-center justify-between px-4 py-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full gradient-blush text-[11px] font-bold text-white">
                          {i + 1}
                        </span>
                        <p className="text-sm truncate">{p.name}</p>
                      </div>
                      <Badge variant="secondary" className="flex-shrink-0 text-xs">
                        {p._sum.quantity} sold
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Settings CTA */}
            <div className="mt-4 rounded-2xl border border-border bg-gradient-to-br from-blush/10 to-rose-50/50 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Settings className="h-4 w-4 text-blush-dark" />
                <p className="font-accent font-semibold text-sm">Store Settings</p>
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                Manage your store configuration, shipping rates, and more.
              </p>
              <Button variant="outline" size="sm" className="w-full" disabled>
                Coming soon
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
