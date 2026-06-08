"use client";

import { Header } from "@/components/header";
import { ProductList } from "@/components/product-list";
import { CartSheet } from "@/components/cart-sheet";
import { useProducts } from "@/hooks/useProducts";

export function Store() {
  const { isLoading } = useProducts();
  return (
    <div className="flex min-h-full flex-col">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        {isLoading ? (
          <p className="text-sm text-muted-foreground">
            Loading products, please wait...
          </p>
        ) : (
          <ProductList />
        )}
      </main>
      <CartSheet />
    </div>
  );
}
