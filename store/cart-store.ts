import { CartItem, Product } from "@/types";
import { create } from "zustand";

interface CartStore {
  cart: CartItem[],
  cartOpen: boolean,
  setCartOpen: (open: boolean) => void,
  addToCart: (product: Product) => void,
  removeFromCart: (productId: number) => void,
  reduceQuantity: (productId: number) => void,
  increaseQuantity: (productId: number) => void,
}

export const useCartStore = create<CartStore>((set, get) => ({
  cart: [],
  cartOpen: false,
  setCartOpen: (open: boolean) => set({ cartOpen: open }),
  addToCart: (product: Product) => set(() => {
    const cart = get().cart
    const existing = cart.find((item) => item.product.id === product.id)
    if (existing) {
      return {
        cart: cart.map((item) => { return item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item })
      }
    }
    return { cart: [...cart, { product, quantity: 1 }] };
  }),
  removeFromCart: (productId: number) => set(() => {
    const cart = get().cart
    return { cart: cart.filter(item => item.product.id !== productId) }
  }),
  reduceQuantity: (productId: number) => set(() => {
    const cart = get().cart
    const item = cart.find(item => item.product.id === productId)
    if (!item) return { cart }
    if (item.quantity <= 1) {
      return { cart: cart.filter(item => item.product.id !== productId) }
    }
    return { cart: cart.map(item => item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item) }
  }),
  increaseQuantity: (productId: number) => set(() => {
    const cart = get().cart
    return { cart: cart.map(item => item.product.id === productId ? { ...item, quantity: item.quantity + 1 } : item) }
  }),
}))