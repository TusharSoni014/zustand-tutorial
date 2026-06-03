"use client";

import { useEffect, useState } from "react";
import type { CartItem, Product } from "@/types";
import { fetchProducts } from "@/lib/api";
import { Header } from "@/components/header";
import { ProductList } from "@/components/product-list";
import { CartSheet } from "@/components/cart-sheet";

export function Store() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then((data) => setProducts(data.products))
      .finally(() => setLoading(false));
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function addToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }

  function removeFromCart(productId: number) {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }

  function updateQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }

  return (
    <div className="flex min-h-full flex-col">
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        {loading ? (
          <p className="text-sm text-muted-foreground">Loading products, please wait...</p>
        ) : (
          <ProductList products={products} onAddToCart={addToCart} />
        )}
      </main>

      <CartSheet
        open={cartOpen}
        onOpenChange={setCartOpen}
        cart={cart}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />
    </div>
  );
}
