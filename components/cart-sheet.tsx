import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCartStore } from "@/store/cart-store";

export function CartSheet() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    removeFromCart,
    increaseQuantity,
    reduceQuantity,
  } = useCartStore();

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Your cart</SheetTitle>
        </SheetHeader>

        {cart.length === 0 ? (
          <p className="px-6 text-sm text-muted-foreground">
            Your cart is empty.
          </p>
        ) : (
          <div className="flex flex-1 flex-col overflow-hidden">
            <ul className="flex-1 space-y-4 overflow-y-auto px-6">
              {cart.map((item) => (
                <li key={item.product.id} className="flex gap-3">
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={item.product.thumbnail}
                      alt={item.product.title}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2">
                    <p className="line-clamp-2 text-sm font-medium">
                      {item.product.title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      ${item.product.price.toFixed(2)}
                    </p>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon-xs"
                        onClick={() => reduceQuantity(item.product.id)}
                      >
                        −
                      </Button>
                      <span className="w-6 text-center text-sm">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon-xs"
                        onClick={() => increaseQuantity(item.product.id)}
                      >
                        +
                      </Button>
                      <Button
                        variant="ghost"
                        size="xs"
                        className="ml-auto text-destructive"
                        onClick={() => removeFromCart(item.product.id)}
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-auto space-y-4 p-6">
              <Separator />
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Total</span>
                <span className="text-lg font-semibold">
                  ${total.toFixed(2)}
                </span>
              </div>
              <Button className="w-full">Checkout</Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
