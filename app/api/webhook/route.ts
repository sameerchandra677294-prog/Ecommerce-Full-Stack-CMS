import Stripe from 'stripe';
import {headers} from 'next/headers'
import { NextResponse } from 'next/server';

import { stripe } from '@/lib/stripe';
import prismadb from '@/lib/prismadb';

export async function POST(req: Request) {
  const body = await req.text();
  const signature = (await headers()).get("Stripe-Signature") as string;

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (error: any) {
    return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const a = session.customer_details?.address;
    const address = [a?.line1, a?.line2, a?.city, a?.state, a?.postal_code, a?.country]
      .filter(Boolean).join(", ");

    const order = await prismadb.order.update({
      where: { id: session.metadata?.orderId },
      data: { isPaid: true, address, phone: session.customer_details?.phone || "" },
      include: { orderItems: true },
    });

    await prismadb.product.updateMany({
      where: { id: { in: order.orderItems.map((i) => i.productId) } },
      data: { isArchived: true },
    });
  }

  return new NextResponse(null, { status: 200 });
}