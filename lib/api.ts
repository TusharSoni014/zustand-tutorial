import type { ProductsResponse } from "@/types"

export async function fetchProducts(): Promise<ProductsResponse> {
  const res = await fetch("https://dummyjson.com/products?limit=12")
  if (!res.ok) throw new Error("Failed to fetch products")
  return res.json()
}
