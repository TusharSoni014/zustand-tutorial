import { fetchProducts } from "@/lib/api";
import { Product } from "@/types";
import { useQuery } from "@tanstack/react-query";

interface ProductsResponse {
  products: Product[];
  total: number;
}

export function useProducts() {
  return useQuery<ProductsResponse>({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
