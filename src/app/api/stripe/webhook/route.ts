import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { getStripe, Stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { sendOrderConfirmation } from "@/lib/email";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = getStripe().webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = session.metadata?.userId;
    const itemsJson = session.metadata?.items;

    if (userId && itemsJson) {
      const items = JSON.parse(itemsJson) as {
        productId: string;
        quantity: number;
        price: number;
        name: string;
      }[];

      const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

      const order = await prisma.order.create({
        data: {
          userId,
          stripeSessionId: session.id,
          status: "PAID",
          total,
          shippingEmail: session.customer_details?.email,
          shippingName: session.customer_details?.name,
          shippingAddress: session.customer_details?.address?.line1,
          shippingCity: session.customer_details?.address?.city,
          shippingZip: session.customer_details?.address?.postal_code,
          shippingCountry: session.customer_details?.address?.country,
          items: {
            create: items.map((item) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.price,
              name: item.name,
            })),
          },
        },
        include: { items: true },
      });

      for (const item of items) {
        await prisma.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      if (session.customer_details?.email) {
        await sendOrderConfirmation(
          session.customer_details.email,
          order.id,
          total,
          items
        );
      }
    }
  }

  return NextResponse.json({ received: true });
}
