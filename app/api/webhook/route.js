import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req) {
  const body = await req.text();
  const signature = req.headers.get("x-paystack-signature");

  // Verify Paystack signature
  const hash = crypto
    .createHmac("sha512", process.env.PAYSTACK_WEBHOOK_SECRET || "")
    .update(body)
    .digest("hex");

  if (hash !== signature) {
    console.warn("⚠️ Invalid webhook signature");
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const event = JSON.parse(body);

  // Handle successful payment
  if (event.event === "charge.success") {
    const transaction = event.data;
    console.log("✅ Payment received:", transaction.reference);
    console.log("Amount:", transaction.amount / 100, transaction.currency);
    console.log("Email:", transaction.customer.email);

    // TODO: Save order to database, send confirmation email, etc.
    // Example:
    // const order = await db.orders.create({
    //   reference: transaction.reference,
    //   amount: transaction.amount / 100,
    //   email: transaction.customer.email,
    //   metadata: transaction.metadata,
    //   status: 'paid',
    // })
  }

  // Handle failed payment
  if (event.event === "charge.failed") {
    console.log("❌ Payment failed:", event.data.reference);
  }

  return NextResponse.json({ received: true });
}
