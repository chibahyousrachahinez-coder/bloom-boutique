"use server";

import { revalidatePath } from "next/cache";
import slugify from "slugify";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function createProduct(formData: FormData) {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") return { error: "Unauthorized" };

  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const compareAtPrice = formData.get("compareAtPrice")
    ? parseFloat(formData.get("compareAtPrice") as string)
    : null;
  const stock = parseInt(formData.get("stock") as string);
  const categoryId = formData.get("categoryId") as string;
  const featured = formData.get("featured") === "on";
  const imagesRaw = formData.get("images") as string;
  const images = imagesRaw ? imagesRaw.split(",").map((s) => s.trim()).filter(Boolean) : [];

  const slug = slugify(name, { lower: true, strict: true });

  await prisma.product.create({
    data: {
      name,
      slug,
      description,
      price,
      compareAtPrice,
      stock,
      categoryId,
      featured,
      images,
    },
  });

  revalidatePath("/shop");
  revalidatePath("/admin/products");
  return { success: true };
}

export async function updateProduct(formData: FormData) {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") return { error: "Unauthorized" };

  const id = formData.get("id") as string;
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const compareAtPrice = formData.get("compareAtPrice")
    ? parseFloat(formData.get("compareAtPrice") as string)
    : null;
  const stock = parseInt(formData.get("stock") as string);
  const categoryId = formData.get("categoryId") as string;
  const featured = formData.get("featured") === "on";
  const imagesRaw = formData.get("images") as string;
  const images = imagesRaw ? imagesRaw.split(",").map((s) => s.trim()).filter(Boolean) : [];

  await prisma.product.update({
    where: { id },
    data: {
      name,
      description,
      price,
      compareAtPrice,
      stock,
      categoryId,
      featured,
      images,
    },
  });

  revalidatePath("/shop");
  revalidatePath("/admin/products");
  return { success: true };
}

export async function deleteProduct(id: string) {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") return { error: "Unauthorized" };

  await prisma.product.delete({ where: { id } });
  revalidatePath("/shop");
  revalidatePath("/admin/products");
  return { success: true };
}

export async function getAdminProducts() {
  return prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getAdminCategories() {
  return prisma.category.findMany({ orderBy: { name: "asc" } });
}

export async function updateStock(productId: string, delta: number) {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") return { error: "Unauthorized" };

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) return { error: "Not found" };

  const newStock = Math.max(0, product.stock + delta);
  await prisma.product.update({ where: { id: productId }, data: { stock: newStock } });
  revalidatePath("/admin/products");
  return { success: true, stock: newStock };
}
