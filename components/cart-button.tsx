import { Button } from "@/components/ui/button";
import { CartBadge } from "@/components/cart-badge";
import { HugeiconsIcon } from "@hugeicons/react";
import { ShoppingCart01Icon } from "@hugeicons/core-free-icons";

type CartButtonProps = {
  count: number;
  onOpenCart: () => void;
};

export function CartButton({ count, onOpenCart }: CartButtonProps) {
  return (
    <Button
      variant="outline"
      size="icon"
      className="relative"
      onClick={onOpenCart}
    >
      <HugeiconsIcon icon={ShoppingCart01Icon} strokeWidth={2} />
      <CartBadge count={count} />
    </Button>
  );
}
