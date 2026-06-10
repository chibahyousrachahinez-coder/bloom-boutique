"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { trackEvent } from "@/lib/analytics";
import { toast } from "sonner";

type ProductCardProps = {
  id: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice?: number | null;
  image: string;
  category?: string;
};

export function ProductCard({
  id,
  name,
  slug,
  price,
  compareAtPrice,
  image,
  category,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const { toggle, has } = useWishlistStore();
  const isWishlisted = has(id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({ id, name, slug, price, image });
    trackEvent("add_to_cart", { currency: "USD", value: price, items: name });
    toast.success(`Added to bag!`, {
      description: name,
      duration: 2500,
      action: { label: "View Bag", onClick: () => window.location.href = "/cart" },
    });
  };

  return (
    <Link href={`/product/${slug}`}>
      <motion.article
        whileHover={{ y: -4 }}
        className="group card-hover overflow-hidden rounded-2xl border border-border bg-card"
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          {imgError ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gradient-blush opacity-60">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
          ) : (
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
              onError={() => setImgError(true)}
            />
          )}
          {category && (
            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 font-accent text-xs capitalize text-muted-foreground backdrop-blur-sm">
              {category}
            </span>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggle(id);
            }}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition-colors hover:bg-blush hover:text-white"
          >
            <Heart
              className={`h-4 w-4 ${isWishlisted ? "fill-blush text-blush" : ""}`}
            />
          </button>
          <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/40 to-transparent p-4 transition-transform duration-300 group-hover:translate-y-0">
            <Button
              size="sm"
              className="w-full"
              onClick={handleAddToCart}
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Bag
            </Button>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-accent text-sm font-medium line-clamp-1">{name}</h3>
          <div className="mt-1 flex items-center gap-2">
            <span className="font-semibold text-blush-dark">{formatPrice(price)}</span>
            {compareAtPrice && compareAtPrice > price && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(compareAtPrice)}
              </span>
            )}
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
