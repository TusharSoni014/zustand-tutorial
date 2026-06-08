import { ProductCard } from "@/components/product-card";
import { useProducts } from "@/hooks/useProducts";

export function ProductList() {
  const { data } = useProducts();
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {data?.products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
