import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getAllOrders } from "@/actions/order-actions";
import { AdminOrdersClient } from "./admin-orders-client";

export const metadata = { title: "Manage Orders" };

export default async function AdminOrdersPage() {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") redirect("/");

  const orders = await getAllOrders().catch(() => []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl font-bold">Manage Orders</h1>
      <AdminOrdersClient orders={orders} />
    </div>
  );
}
