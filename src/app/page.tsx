import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/store/product-card";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/scroll-reveal";
import { getFeaturedProducts, getCategories } from "@/lib/products";

export default async function HomePage() {
  let featuredProducts: Awaited<ReturnType<typeof getFeaturedProducts>> = [];
  let categories: Awaited<ReturnType<typeof getCategories>> = [];

  try {
    [featuredProducts, categories] = await Promise.all([
      getFeaturedProducts(),
      getCategories(),
    ]);
  } catch {
    // Database not connected yet — show static content
  }

  const testimonials = [
    {
      name: "Sophie M.",
      text: "Absolutely obsessed with the rose gold lip gloss! The packaging is so cute and the formula is perfect.",
      rating: 5,
    },
    {
      name: "Emma L.",
      text: "Bloom Boutique has become my go-to for skincare. Everything feels luxurious yet affordable.",
      rating: 5,
    },
    {
      name: "Aria K.",
      text: "The silk scarf I ordered is gorgeous. Fast shipping and beautiful presentation!",
      rating: 5,
    },
  ];

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-background to-secondary" />
        <div className="relative mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
          <ScrollReveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-accent text-xs text-muted-foreground">
              <Sparkles className="h-3 w-3 text-rose-gold" />
              New arrivals every week
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1 className="mt-6 max-w-3xl font-serif text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
              Beauty that makes you{" "}
              <span className="gradient-text">bloom</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Curated fashion and beauty essentials crafted for the modern woman
              who loves a touch of elegance.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/shop">
                <Button size="lg">
                  Shop Collection
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/shop?category=skincare">
                <Button size="lg" variant="outline">
                  Explore Skincare
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {categories.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-center font-serif text-3xl font-bold">
              Shop by Category
            </h2>
            <p className="mt-2 text-center text-muted-foreground">
              Find your perfect match
            </p>
          </ScrollReveal>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => (
              <StaggerItem key={cat.id}>
                <Link href={`/shop?category=${cat.slug}`}>
                  <div className="group card-hover overflow-hidden rounded-2xl border border-border bg-card">
                    <div className="relative aspect-square overflow-hidden bg-muted">
                      {cat.image && (
                        <Image
                          src={cat.image}
                          alt={cat.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <h3 className="absolute bottom-4 left-4 font-serif text-xl text-white">
                        {cat.name}
                      </h3>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>
      )}

      {featuredProducts.length > 0 && (
        <section className="bg-secondary/30 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="flex items-end justify-between">
                <div>
                  <h2 className="font-serif text-3xl font-bold">Featured</h2>
                  <p className="mt-2 text-muted-foreground">Handpicked just for you</p>
                </div>
                <Link href="/shop" className="hidden sm:block">
                  <Button variant="ghost">
                    View All <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </ScrollReveal>

            <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <StaggerItem key={product.id}>
                  <ProductCard
                    id={product.id}
                    name={product.name}
                    slug={product.slug}
                    price={product.price}
                    compareAtPrice={product.compareAtPrice}
                    image={product.images[0] ?? "/placeholder.jpg"}
                    category={product.category.name}
                  />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-center font-serif text-3xl font-bold">
            Loved by Our Community
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.1} direction={i % 2 === 0 ? "left" : "right"}>
              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="flex gap-1 text-rose-gold">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <span key={j}>★</span>
                  ))}
                </div>
                <p className="mt-4 text-sm text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 font-accent text-sm font-semibold">{t.name}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
