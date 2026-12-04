"use client";

import { Button } from "@/components/ui/Button";
import { useCart } from "@/components/shop/CartProvider";

type AddToCartButtonProps = {
  slug: string;
  title: string;
  image: string;
  priceToman: number | null;
  className?: string;
};

export function AddToCartButton({
  slug,
  title,
  image,
  priceToman,
  className = "",
}: AddToCartButtonProps) {
  const { addItem } = useCart();

  return (
    <Button
      type="button"
      variant="primary"
      className={className}
      onClick={() => addItem({ slug, title, image, priceToman })}
    >
      افزودن به سبد
    </Button>
  );
}
