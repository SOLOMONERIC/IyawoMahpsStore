import { NextResponse } from "next/server";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const reference = searchParams.get("reference");

  if (!reference) {
    return NextResponse.json({ error: "Missing reference" }, { status: 400 });
  }

  try {
    // Verify payment with Paystack
    const paystackRes = await fetch(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        },
      },
    );

    if (!paystackRes.ok) {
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

    // Return transaction data (Paystack format)
    return NextResponse.json({
      session: {
        id: data.data.reference,
        payment_status: "paid",
        amount_total: data.data.amount,
        amount_subtotal: data.data.amount,
        currency: data.data.currency,
        created: Math.floor(data.data.created_at / 1000), // Convert to Unix timestamp
        customer_details: {
          name:
            data.data.customer.first_name + " " + data.data.customer.last_name,
          email: data.data.customer.email,
          phone: data.data.customer.phone || null,
          address: null, // Paystack doesn't collect address by default
        },
        line_items: {
          data: (data.data.metadata?.items || []).map((item) => ({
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
          })),
        },
        total_details: {
          amount_discount: 0,
          amount_shipping: 0,
        },
      },
    });
  } catch (err) {
    console.error("Session verification error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
