import { Button } from "@/components/ui/button";
import { CartBadge } from "@/components/cart-badge";
import { HugeiconsIcon } from "@hugeicons/react";
import { ShoppingCart01Icon } from "@hugeicons/core-free-icons";
import { useCartStore } from "@/store/cart-store";

export function CartButton() {
  const { setCartOpen } = useCartStore();
  return (
    <Button
      variant="outline"
      size="icon"
      className="relative"
      onClick={() => setCartOpen(true)}
    >
      <HugeiconsIcon icon={ShoppingCart01Icon} strokeWidth={2} />
      <CartBadge />
    </Button>
  );
}
