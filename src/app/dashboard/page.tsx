import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getUserOrders } from "@/actions/order-actions";
import { DashboardClient } from "./dashboard-client";

export const metadata = { title: "My Dashboard — Bloom Boutique" };

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/dashboard");

  const orders = await getUserOrders().catch(() => []);

  return (
    <DashboardClient
      userId={session.user.id}
      name={session.user.name ?? ""}
      email={session.user.email ?? ""}
      orders={orders}
    />
  );
}
