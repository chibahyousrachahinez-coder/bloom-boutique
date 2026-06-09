"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

type Category = { id: string; name: string; slug: string };

type ShopFiltersProps = {
  categories: Category[];
  currentParams: { category?: string; search?: string; sort?: string };
};

export function ShopFilters({ categories, currentParams }: ShopFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/shop?${params.toString()}`);
  }

  return (
    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => updateParam("category", "")}
          className={`rounded-full px-4 py-1.5 font-accent text-sm transition-colors ${
            !currentParams.category
              ? "gradient-blush text-white"
              : "border border-border bg-card text-muted-foreground hover:bg-secondary"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => updateParam("category", cat.slug)}
            className={`rounded-full px-4 py-1.5 font-accent text-sm transition-colors ${
              currentParams.category === cat.slug
                ? "gradient-blush text-white"
                : "border border-border bg-card text-muted-foreground hover:bg-secondary"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search..."
            defaultValue={currentParams.search}
            className="pl-9 w-48"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                updateParam("search", (e.target as HTMLInputElement).value);
              }
            }}
          />
        </div>
        <select
          defaultValue={currentParams.sort ?? "newest"}
          onChange={(e) => updateParam("sort", e.target.value)}
          className="rounded-2xl border border-border bg-card px-3 py-2 text-sm"
        >
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name">Name A-Z</option>
        </select>
      </div>
    </div>
  );
}
