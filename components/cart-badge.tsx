import { Badge } from "@/components/ui/badge";

type CartBadgeProps = {
  count: number;
};

export function CartBadge({ count }: CartBadgeProps) {
  if (count === 0) return null;

  return (
    <Badge className="absolute -top-1 -right-1 size-5 justify-center p-0">
      {count}
    </Badge>
  );
}
