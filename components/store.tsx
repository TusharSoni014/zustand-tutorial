"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/types";
import { fetchProducts } from "@/lib/api";
import { Header } from "@/components/header";
import { ProductList } from "@/components/product-list";
import { CartSheet } from "@/components/cart-sheet";

export function Store() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then((data) => setProducts(data.products))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex min-h-full flex-col">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        {loading ? (
          <p className="text-sm text-muted-foreground">
            Loading products, please wait...
          </p>
        ) : (
          <ProductList products={products} />
        )}
      </main>
      <CartSheet />
    </div>
  );
}
