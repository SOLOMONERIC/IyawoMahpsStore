import { NextResponse } from "next/server";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const reference = searchParams.get("reference");

  if (!reference) {
    return NextResponse.json({ error: "Missing reference" }, { status: 400 });
  }

  if (!process.env.PAYSTACK_SECRET_KEY) {
    return NextResponse.json(
      { error: "Payment integration not configured" },
      { status: 500 },
    );
  }

  try {
    const paystackRes = await fetch(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        },
      },
    );

    if (!paystackRes.ok) {
      const error = await paystackRes.json().catch(() => null);
      console.error("Paystack verify error:", error);
      return NextResponse.json(
        { error: "Failed to verify payment" },
        { status: 400 },
      );
    }

    const data = await paystackRes.json();

    if (!data.status || data.data.status !== "success") {
      return NextResponse.json(
        { error: "Payment not successful" },
        { status: 400 },
      );
    }

    const customer = data.data.customer || {};
    const createdAt =
      Number(data.data.created_at) || Date.parse(data.data.created_at);
    const createdAtMillis = createdAt > 1e12 ? createdAt : createdAt * 1000;
    const createdSeconds =
      createdAt > 0
        ? Math.floor(createdAtMillis / 1000)
        : Math.floor(Date.now() / 1000);
    const lineItems = (data.data.metadata?.items || []).map((item) => ({
      id: item.id,
      quantity: item.quantity,
      description: item.name,
      price: {
        unit_amount: Math.round(item.price * 100),
        product: {
          name: item.name,
          description: item.brand,
          metadata: {
            productId: item.id,
            brand: item.brand,
            shade: item.shade,
            volume: item.volume,
          },
        },
      },
    }));

    return NextResponse.json({
      session: {
        id: data.data.reference,
        payment_status: "paid",
        amount_total: data.data.amount,
        amount_subtotal: data.data.amount,
        currency: data.data.currency,
        created: createdSeconds,
        customer_details: {
          name: [customer.first_name, customer.last_name]
            .filter(Boolean)
            .join(" ")
            .trim(),
          email: customer.email,
          phone: customer.phone || null,
          address: null,
        },
        line_items: {
          data: lineItems,
        },
        total_details: {
          amount_discount: 0,
          amount_shipping: 0,
        },
      },
    });
  } catch (err) {
    console.error("Session verification error:", err);
    return NextResponse.json({ error: "Order lookup failed" }, { status: 500 });
  }
}
