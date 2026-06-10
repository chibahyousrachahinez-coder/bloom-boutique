"use server";

import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getStripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";

export async function createCheckoutSession(
  items: { id: string; name: string; price: number; quantity: number; image: string }[]
) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?callbackUrl=/checkout");
  }

  if (items.length === 0) {
    return { error: "Cart is empty" };
  }

  const lineItems = items.map((item) => ({
    price_data: {
      currency: "usd",
      product_data: {
        name: item.name,
        images: [item.image],
      },
      unit_amount: Math.round(item.price * 100),
    },
    quantity: item.quantity,
  }));

  const checkoutSession = await getStripe().checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card", "paypal"],
    line_items: lineItems,
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/orders?success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/cart?cancelled=true`,
    customer_email: session.user.email ?? undefined,
    metadata: {
      userId: session.user.id,
      items: JSON.stringify(
        items.map((i) => ({ productId: i.id, quantity: i.quantity, price: i.price, name: i.name }))
      ),
    },
  });

  return { url: checkoutSession.url };
}

export async function getUserOrders() {
  const session = await auth();
  if (!session?.user) return [];

  return prisma.order.findMany({
    where: { userId: session.user.id },
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: "desc" },
  });
}

export async function getAllOrders() {
  return prisma.order.findMany({
    include: {
      user: { select: { name: true, email: true } },
      items: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function updateOrderStatus(orderId: string, status: string) {
  await prisma.order.update({
    where: { id: orderId },
    data: { status: status as "PENDING" | "PAID" | "SHIPPED" | "DELIVERED" | "CANCELLED" },
  });
  return { success: true };
}

export async function getAdminStats() {
  const [totalOrders, totalRevenue, productCount] = await Promise.all([
    prisma.order.count({ where: { status: { not: "CANCELLED" } } }),
    prisma.order.aggregate({
      where: { status: { in: ["PAID", "SHIPPED", "DELIVERED"] } },
      _sum: { total: true },
    }),
    prisma.product.count(),
  ]);

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const ordersToday = await prisma.order.count({
    where: { createdAt: { gte: todayStart } },
  });

  const topProducts = await prisma.orderItem.groupBy({
    by: ["productId", "name"],
    _sum: { quantity: true },
    orderBy: { _sum: { quantity: "desc" } },
    take: 5,
  });

  return {
    totalOrders,
    totalRevenue: totalRevenue._sum.total ?? 0,
    productCount,
    ordersToday,
    topProducts,
  };
}
