import Image from "next/image";
import type { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type ProductCardProps = {
  product: Product;
  onAddToCart: (product: Product) => void;
};

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Card size="sm" className="pt-0">
      <div className="relative aspect-square w-full overflow-hidden">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
      </div>
      <CardHeader>
        <Badge variant="secondary" className="w-fit capitalize">
          {product.category}
        </Badge>
        <CardTitle className="line-clamp-2">{product.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-lg font-semibold">${product.price.toFixed(2)}</p>
        <p className="text-xs text-muted-foreground">★ {product.rating}</p>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={() => onAddToCart(product)}>
          Add to cart
        </Button>
      </CardFooter>
    </Card>
  );
}
