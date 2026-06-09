import { getProducts, getCategories } from "@/lib/products";
import { ProductCard } from "@/components/store/product-card";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/scroll-reveal";
import { ShopFilters } from "./shop-filters";

type ShopContentProps = {
  params: { category?: string; search?: string; sort?: string };
};

export async function ShopContent({ params }: ShopContentProps) {
  let products: Awaited<ReturnType<typeof getProducts>> = [];
  let categories: Awaited<ReturnType<typeof getCategories>> = [];

  try {
    [products, categories] = await Promise.all([
      getProducts(params),
      getCategories(),
    ]);
  } catch {
    // Database not connected
  }

  const categoryName = categories.find((c) => c.slug === params.category)?.name;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <ScrollReveal>
        <h1 className="font-serif text-4xl font-bold">
          {categoryName ? categoryName : "Shop All"}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {products.length} {products.length === 1 ? "product" : "products"}
        </p>
      </ScrollReveal>

      <ShopFilters categories={categories} currentParams={params} />

      {products.length === 0 ? (
        <div className="py-20 text-center text-muted-foreground">
          <p>No products found. Try adjusting your filters.</p>
        </div>
      ) : (
        <StaggerContainer className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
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
      )}
    </div>
  );
}
