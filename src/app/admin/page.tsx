import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { getAdminStats } from "@/actions/order-actions";
import { formatPrice } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, ShoppingCart, DollarSign, TrendingUp } from "lucide-react";

export const metadata = { title: "Admin Dashboard" };

export default async function AdminPage() {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") redirect("/");

  const stats = await getAdminStats().catch(() => ({
    totalOrders: 0,
    totalRevenue: 0,
    productCount: 0,
    ordersToday: 0,
    topProducts: [],
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl font-bold">Admin Dashboard</h1>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-blush-dark">
              {formatPrice(stats.totalRevenue)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.totalOrders}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Orders Today</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.ordersToday}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.productCount}</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 flex gap-4">
        <Link href="/admin/products" className="rounded-2xl border border-border bg-card px-6 py-4 hover:bg-secondary transition-colors">
          <p className="font-accent font-semibold">Manage Products</p>
          <p className="text-sm text-muted-foreground">Add, edit, or remove products</p>
        </Link>
        <Link href="/admin/orders" className="rounded-2xl border border-border bg-card px-6 py-4 hover:bg-secondary transition-colors">
          <p className="font-accent font-semibold">Manage Orders</p>
          <p className="text-sm text-muted-foreground">View and update order status</p>
        </Link>
      </div>

      {stats.topProducts.length > 0 && (
        <div className="mt-12">
          <h2 className="font-serif text-2xl font-bold">Top Products</h2>
          <div className="mt-4 space-y-2">
            {stats.topProducts.map((p, i) => (
              <div key={p.productId} className="flex justify-between rounded-xl border border-border bg-card px-4 py-3">
                <span className="text-sm">{i + 1}. {p.name}</span>
                <span className="text-sm text-muted-foreground">{p._sum.quantity} sold</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
