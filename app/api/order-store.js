import { promises as fs } from "node:fs";
import path from "node:path";
import prisma from "@/lib/db";

const filePath = process.env.ORDER_STORE_PATH
  ? path.resolve(process.cwd(), process.env.ORDER_STORE_PATH)
  : path.resolve(process.cwd(), "data/orders.json");

async function readOrdersFile() {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

async function saveOrderFile(order) {
  const orders = await readOrdersFile();
  const existingIndex = orders.findIndex(
    (item) => item.reference === order.reference,
  );

  if (existingIndex > -1) {
    orders[existingIndex] = {
      ...orders[existingIndex],
      ...order,
      updatedAt: new Date().toISOString(),
    };
  } else {
    orders.push(order);
  }

  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(orders, null, 2), "utf8");
  return order;
}

export async function readOrders() {
  try {
    return await prisma.order.findMany({ orderBy: { createdAt: "desc" } });
  } catch (err) {
    console.warn(
      "Order store DB unavailable, falling back to file store.",
      err,
    );
    return readOrdersFile();
  }
}

export async function saveOrder(order) {
  try {
    const upsertData = {
      reference: order.reference,
      email: order.email,
      currency: order.currency,
      amount: order.amount,
      status: order.status,
      paidAt: order.paidAt ? new Date(order.paidAt) : null,
      failedAt: order.failedAt ? new Date(order.failedAt) : null,
      paystackId: order.paystackId || null,
      items: order.items,
      metadata: order.metadata ?? null,
    };

    return await prisma.order.upsert({
      where: { reference: order.reference },
      create: {
        ...upsertData,
        createdAt: order.createdAt ? new Date(order.createdAt) : new Date(),
      },
      update: {
        email: order.email,
        currency: order.currency,
        amount: order.amount,
        status: order.status,
        paidAt: order.paidAt ? new Date(order.paidAt) : undefined,
        failedAt: order.failedAt ? new Date(order.failedAt) : undefined,
        paystackId: order.paystackId || undefined,
        items: order.items,
        metadata: order.metadata ?? undefined,
      },
    });
  } catch (err) {
    console.warn(
      "Order store DB save failed, falling back to file store.",
      err,
    );
    return saveOrderFile(order);
  }
}
