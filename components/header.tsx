import { CartButton } from "@/components/cart-button";

export function Header() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div>
          <h1 className="text-lg font-semibold">Simple Store</h1>
        </div>
        <CartButton />
      </div>
    </header>
  );
}
