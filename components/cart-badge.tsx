import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/store/cart-store";

export function CartBadge() {
  const { cart } = useCartStore();
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  if (count === 0) return null;

  return (
    <Badge className="absolute -top-1 -right-1 size-5 justify-center p-0">
      {count}
    </Badge>
  );
}
