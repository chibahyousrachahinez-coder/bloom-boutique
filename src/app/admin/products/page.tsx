import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getAdminProducts, getAdminCategories } from "@/actions/product-actions";
import { AdminProductsClient } from "./admin-products-client";

export const metadata = { title: "Manage Products" };

export default async function AdminProductsPage() {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") redirect("/");

  const [products, categories] = await Promise.all([
    getAdminProducts().catch(() => []),
    getAdminCategories().catch(() => []),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl font-bold">Manage Products</h1>
      <AdminProductsClient products={products} categories={categories} />
    </div>
  );
}
