import { CartButton } from "@/components/cart-button";

type HeaderProps = {
  cartCount: number;
  onOpenCart: () => void;
};

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div>
          <h1 className="text-lg font-semibold">Simple Store</h1>
        </div>
        <CartButton count={cartCount} onOpenCart={onOpenCart} />
      </div>
    </header>
  );
}
