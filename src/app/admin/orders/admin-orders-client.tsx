"use client";

import { formatPrice } from "@/lib/utils";
import { format } from "date-fns";
import { updateOrderStatus } from "@/actions/order-actions";

type Order = {
  id: string;
  status: string;
  total: number;
  createdAt: Date;
  shippingName: string | null;
  shippingEmail: string | null;
  user: { name: string | null; email: string };
  items: { name: string; quantity: number; price: number }[];
};

const statuses = ["PENDING", "PAID", "SHIPPED", "DELIVERED", "CANCELLED"];

export function AdminOrdersClient({ orders }: { orders: Order[] }) {
  const handleStatusChange = async (orderId: string, status: string) => {
    await updateOrderStatus(orderId, status);
    window.location.reload();
  };

  return (
    <div className="mt-8 space-y-4">
      {orders.length === 0 ? (
        <p className="text-muted-foreground">No orders yet.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="rounded-2xl border border-border bg-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-accent font-semibold">
                  #{order.id.slice(-8).toUpperCase()} — {order.user.name ?? order.user.email}
                </p>
                <p className="text-sm text-muted-foreground">
                  {format(new Date(order.createdAt), "MMM d, yyyy h:mm a")}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order.id, e.target.value)}
                  className="rounded-xl border border-border bg-card px-3 py-1.5 text-sm"
                >
                  {statuses.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <span className="font-semibold text-blush-dark">{formatPrice(order.total)}</span>
              </div>
            </div>
            <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
              {order.items.map((item, i) => (
                <li key={i}>{item.name} x{item.quantity} — {formatPrice(item.price * item.quantity)}</li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
}
