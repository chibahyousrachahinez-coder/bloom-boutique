import { Suspense } from "react";
import { ShopContent } from "./shop-content";

export const metadata = {
  title: "Shop",
  description: "Browse our collection of fashion and beauty products.",
};

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string; sort?: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-20 text-center">Loading...</div>}>
      <ShopPageInner searchParams={searchParams} />
    </Suspense>
  );
}

async function ShopPageInner({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string; sort?: string }>;
}) {
  const params = await searchParams;
  return <ShopContent params={params} />;
}
