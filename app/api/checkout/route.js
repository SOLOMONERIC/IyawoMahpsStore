import { NextResponse } from "next/server";
import { saveOrder } from "@/app/api/order-store";
import { getProductById } from "@/data/products";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req) {
  try {
    if (!process.env.PAYSTACK_SECRET_KEY) {
      return NextResponse.json(
        { error: "Payment integration is not configured" },
        { status: 500 },
      );
    }

    const { items, customerEmail } = await req.json();

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "No items in cart" }, { status: 400 });
    }

    if (!customerEmail || !emailRegex.test(customerEmail)) {
      return NextResponse.json(
        { error: "A valid email address is required" },
        { status: 400 },
      );
    }

    const currency = process.env.NEXT_PUBLIC_CURRENCY_CODE || "NGN";
    const sanitizedItems = [];

    for (const [index, item] of items.entries()) {
      if (
        !item ||
        typeof item.id !== "string" ||
        !Number.isInteger(item.quantity) ||
        item.quantity <= 0
      ) {
        return NextResponse.json(
          { error: `Invalid cart item at index ${index}` },
          { status: 400 },
        );
      }

      const product = getProductById(item.id);
      if (!product?.inStock) {
        return NextResponse.json(
          { error: `Product unavailable: ${item.id}` },
          { status: 400 },
        );
      }

      if (product.currency && product.currency !== currency) {
        return NextResponse.json(
          {
            error: `Product currency mismatch for ${item.id}: expected ${currency}`,
          },
          { status: 400 },
        );
      }

      sanitizedItems.push({
        id: product.id,
        name: product.name,
        quantity: item.quantity,
        price: product.price,
        brand: product.brand || "",
        shade: product.shade || "",
        volume: product.volume || "",
      });
    }

    const totalAmount = Math.round(
      sanitizedItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      ) * 100,
    );

    const orderMetadata = {
      store: process.env.NEXT_PUBLIC_STORE_NAME || "DAEMA'S ESSENCE",
      itemCount: sanitizedItems.reduce((s, i) => s + i.quantity, 0),
      customerEmail,
      items: sanitizedItems,
    };

    const reference = `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
      ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")
      : "http://localhost:3000";
    const callbackUrl = `${siteUrl}/success?reference=${encodeURIComponent(
      reference,
    )}`;

    const paystackRes = await fetch(
      "https://api.paystack.co/transaction/initialize",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: customerEmail,
          amount: totalAmount,
          currency: process.env.NEXT_PUBLIC_CURRENCY_CODE || "NGN",
          reference,
          metadata: orderMetadata,
          callback_url: callbackUrl,
        }),
      },
    );

    if (!paystackRes.ok) {
      const error = await paystackRes.json().catch(() => null);
      console.error("Paystack initialization error:", error);
      return NextResponse.json(
        { error: "Failed to initialize payment" },
        { status: 500 },
      );
    }

    const data = await paystackRes.json();

    await saveOrder({
      reference,
      email: customerEmail,
      items: orderMetadata.items,
      amount: totalAmount,
      currency,
      status: "pending",
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ url: data.data.authorization_url });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 });
  }
}
