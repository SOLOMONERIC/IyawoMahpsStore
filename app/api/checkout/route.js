import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { items, customerEmail } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "No items in cart" }, { status: 400 });
    }

    // Calculate total amount in kobo (smallest currency unit for Paystack)
    const totalAmount = Math.round(
      items.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100,
    );

    // Build order metadata
    const orderMetadata = {
      store: process.env.NEXT_PUBLIC_STORE_NAME || "DAEMA'S ESSENCE",
      itemCount: items.reduce((s, i) => s + i.quantity, 0),
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        brand: item.brand || "",
        shade: item.shade || "",
        volume: item.volume || "",
      })),
    };

    // Initialize Paystack transaction
    const paystackRes = await fetch(
      "https://api.paystack.co/transaction/initialize",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: customerEmail || "customer@example.com",
          amount: totalAmount,
          currency: process.env.NEXT_PUBLIC_CURRENCY_CODE || "NGN",
          reference: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          metadata: orderMetadata,
          callback_url: `${process.env.NEXT_PUBLIC_SITE_URL}/success`,
        }),
      },
    );

    if (!paystackRes.ok) {
      const error = await paystackRes.json();
      console.error("Paystack initialization error:", error);
      return NextResponse.json(
        { error: "Failed to initialize payment" },
        { status: 500 },
      );
    }

    const data = await paystackRes.json();

    return NextResponse.json({ url: data.data.authorization_url });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
