import { NextResponse } from "next/server";
import crypto from "node:crypto";
import prisma from "@/lib/db";
import { saveOrder } from "@/app/api/order-store";

export async function POST(req) {
  if (!process.env.PAYSTACK_WEBHOOK_SECRET) {
    console.error("Webhook secret is not configured");
    return NextResponse.json(
      { error: "Webhook secret is not configured" },
      { status: 500 },
    );
  }

  const body = await req.text();
  const signature = req.headers.get("x-paystack-signature");

  if (!signature) {
    console.warn("Missing webhook signature");
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const hash = crypto
    .createHmac("sha512", process.env.PAYSTACK_WEBHOOK_SECRET)
    .update(body)
    .digest("hex");

  if (hash !== signature) {
    console.warn("⚠️ Invalid webhook signature");
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let event;
  try {
    event = JSON.parse(body);
  } catch (error) {
    console.error("Webhook JSON parse error:", error);
    return NextResponse.json(
      { error: "Invalid webhook payload" },
      { status: 400 },
    );
  }

  const eventId = event.id || event.data?.id;
  if (eventId) {
    try {
      const existingEvent = await prisma.webhookEvent.findUnique({
        where: { id: eventId },
      });
      if (existingEvent) {
        return NextResponse.json({ received: true });
      }
      await prisma.webhookEvent.create({
        data: {
          id: eventId,
          eventType: event.event,
          reference: event.data?.reference || null,
        },
      });
    } catch (e) {
      console.warn("Webhook replay protection failed, continuing anyway.", e);
    }
  }

  if (event.event === "charge.success") {
    const transaction = event.data;
    console.log("✅ Payment received:", transaction.reference);

    await saveOrder({
      reference: transaction.reference,
      email: transaction.customer.email,
      amount: transaction.amount,
      currency: transaction.currency,
      status: "paid",
      paidAt: new Date().toISOString(),
      metadata: transaction.metadata || {},
      paystackId: transaction.id,
    });
  }

  if (event.event === "charge.failed") {
    console.log("❌ Payment failed:", event.data.reference);
    await saveOrder({
      reference: event.data.reference,
      email: event.data.customer?.email || null,
      amount: event.data.amount,
      currency: event.data.currency,
      status: "failed",
      failedAt: new Date().toISOString(),
      metadata: event.data.metadata || {},
      paystackId: event.data.id,
    });
  }

  return NextResponse.json({ received: true });
}
