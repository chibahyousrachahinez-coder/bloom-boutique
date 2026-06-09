import { NextRequest, NextResponse } from "next/server";
import { getProductsByIds } from "@/lib/products";

export async function GET(req: NextRequest) {
  const ids = req.nextUrl.searchParams.get("ids")?.split(",").filter(Boolean) ?? [];
  if (ids.length === 0) return NextResponse.json([]);

  try {
    const products = await getProductsByIds(ids);
    return NextResponse.json(products);
  } catch {
    return NextResponse.json([]);
  }
}
