"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, ShoppingBag, Star, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { trackEvent } from "@/lib/analytics";
import { addReview } from "@/actions/auth-actions";
import { toast } from "sonner";
import { useSession } from "next-auth/react";
type ProductDetailProps = {
  product: {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    compareAtPrice: number | null;
    images: string[];
    stock: number;
    featured: boolean;
    categoryId: string;
    createdAt: Date;
    updatedAt: Date;
    category: { id: string; name: string; slug: string; image: string | null; createdAt: Date };
    variants: { id: string; size: string | null; color: string | null; stock: number }[];
    reviews: {
      id: string;
      rating: number;
      comment: string;
      createdAt: Date;
      user: { name: string | null; image: string | null };
    }[];
  };
};

export function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const { data: session } = useSession();
  const addItem = useCartStore((s) => s.addItem);
  const { toggle, has } = useWishlistStore();
  const isWishlisted = has(product.id);

  const avgRating =
    product.reviews.length > 0
      ? product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length
      : 0;

  const handleAddToCart = () => {
    addItem(
      {
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        image: product.images[0] ?? "",
      },
      quantity
    );
    trackEvent("add_to_cart", {
      currency: "USD",
      value: product.price * quantity,
      items: product.name,
    });
    toast.success(`Added to bag!`, {
      description: `${product.name} × ${quantity}`,
      duration: 2500,
      action: { label: "View Bag", onClick: () => window.location.href = "/cart" },
    });
  };

  const handleReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.user) return;
    const fd = new FormData();
    fd.set("userId", session.user.id);
    fd.set("productId", product.id);
    fd.set("rating", reviewRating.toString());
    fd.set("comment", reviewComment);
    await addReview(fd);
    setReviewComment("");
    window.location.reload();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-2">
        <ScrollReveal direction="left">
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
              <Image
                src={product.images[selectedImage] ?? product.images[0] ?? "/placeholder.jpg"}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative h-20 w-20 overflow-hidden rounded-xl border-2 ${
                      selectedImage === i ? "border-blush" : "border-transparent"
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <div>
            <span className="font-accent text-sm capitalize text-rose-gold">
              {product.category.name}
            </span>
            <h1 className="mt-2 font-serif text-4xl font-bold">{product.name}</h1>

            {product.reviews.length > 0 && (
              <div className="mt-2 flex items-center gap-2">
                <div className="flex text-rose-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < Math.round(avgRating) ? "fill-current" : ""}`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  ({product.reviews.length} reviews)
                </span>
              </div>
            )}

            <div className="mt-4 flex items-center gap-3">
              <span className="text-2xl font-semibold text-blush-dark">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>

            <p className="mt-6 text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="text-sm text-muted-foreground">Quantity</span>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="w-8 text-center">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="h-3 w-3" />
              </Button>
              <span className="text-sm text-muted-foreground">
                {product.stock} in stock
              </span>
            </div>

            <div className="mt-8 flex gap-3">
              <Button
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Bag
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => toggle(product.id)}
              >
                <Heart className={`h-4 w-4 ${isWishlisted ? "fill-blush text-blush" : ""}`} />
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <ScrollReveal className="mt-20">
        <h2 className="font-serif text-2xl font-bold">Reviews</h2>

        {session && (
          <form onSubmit={handleReview} className="mt-6 max-w-lg space-y-4">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setReviewRating(i + 1)}
                >
                  <Star
                    className={`h-5 w-5 ${i < reviewRating ? "fill-rose-gold text-rose-gold" : "text-muted"}`}
                  />
                </button>
              ))}
            </div>
            <Input
              placeholder="Share your thoughts..."
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              required
            />
            <Button type="submit" size="sm">Submit Review</Button>
          </form>
        )}

        <div className="mt-8 space-y-4">
          {product.reviews.map((review) => (
            <div key={review.id} className="rounded-2xl border border-border bg-card p-4">
              <div className="flex items-center gap-2">
                <span className="font-accent text-sm font-semibold">
                  {review.user.name ?? "Anonymous"}
                </span>
                <div className="flex text-rose-gold text-xs">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{review.comment}</p>
            </div>
          ))}
          {product.reviews.length === 0 && (
            <p className="text-sm text-muted-foreground">No reviews yet. Be the first!</p>
          )}
        </div>
      </ScrollReveal>
    </div>
  );
}
