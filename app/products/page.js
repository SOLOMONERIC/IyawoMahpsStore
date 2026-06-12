"use client";
import { Suspense } from "react";
import ProductGrid from "@/components/ProductGrid";

function ProductsContent() {
  return <ProductGrid />;
}

export default function ProductsPage() {
  return (
    <div className="pt-24">
      <Suspense
        fallback={
          <div className="py-40 text-center text-mist/40 text-sm">
            Loading...
          </div>
        }
      >
        <ProductsContent />
      </Suspense>
    </div>
  );
}
