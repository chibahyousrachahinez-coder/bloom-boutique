import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const categories = [
  {
    name: "Makeup",
    slug: "makeup",
    image: "/products/medicube-pink.png",
  },
  {
    name: "Skincare",
    slug: "skincare",
    image: "/products/fino-haircare.png",
  },
  {
    name: "Fashion",
    slug: "fashion",
    image: "/products/outfit-sage.png",
  },
  {
    name: "Accessories",
    slug: "accessories",
    image: "/products/accessories-jewelry.png",
  },
];

const products = [
  // ── Makeup ──────────────────────────────────────────────────────────
  {
    name: "Silk Glow Liquid Blush (Blush Pink)",
    slug: "silk-glow-liquid-blush",
    description:
      "A buildable, skin-melting liquid blush in the most flattering blush pink shade. Lightweight formula blends effortlessly for a natural flushed finish that lasts all day without creasing.",
    price: 24.0,
    compareAtPrice: null,
    stock: 60,
    featured: true,
    categorySlug: "makeup",
    images: ["/products/medicube-pink.png"],
  },
  {
    name: "Hydrating Lip Oil (Rose Gold Shimmer)",
    slug: "hydrating-lip-oil-rose-gold",
    description:
      "A non-sticky, ultra-nourishing lip oil with a gorgeous rose gold shimmer. Infused with jojoba oil and vitamin E to plump and hydrate lips while giving them a glossy, glass-like finish.",
    price: 18.0,
    compareAtPrice: null,
    stock: 80,
    featured: true,
    categorySlug: "makeup",
    images: ["/products/mediheal-collection.png"],
  },
  {
    name: "Velvet Matte Setting Powder",
    slug: "velvet-matte-setting-powder",
    description:
      "An ultra-fine, translucent setting powder that blurs pores, controls shine, and locks your makeup in place for up to 16 hours. The silky velvet formula feels weightless on the skin.",
    price: 32.0,
    compareAtPrice: null,
    stock: 45,
    featured: false,
    categorySlug: "makeup",
    images: ["/products/korean-skincare.png"],
  },

  // ── Skincare ─────────────────────────────────────────────────────────
  {
    name: "Glow Serum (10% Niacinamide + Hyaluronic Acid)",
    slug: "glow-serum-niacinamide",
    description:
      "A powerhouse brightening serum combining 10% niacinamide to visibly reduce pores and even skin tone, with three forms of hyaluronic acid for deep, long-lasting hydration. Skin looks plump and luminous from the first use.",
    price: 28.0,
    compareAtPrice: null,
    stock: 70,
    featured: true,
    categorySlug: "skincare",
    images: ["/products/medicube-pink.png"],
  },
  {
    name: "Whipped Ceramide Cream (Barrier Support)",
    slug: "whipped-ceramide-cream",
    description:
      "A rich yet lightweight whipped moisturiser packed with ceramides, peptides, and squalane to repair and strengthen your skin barrier. Soothes redness, locks in moisture, and leaves skin feeling velvety soft.",
    price: 35.0,
    compareAtPrice: null,
    stock: 55,
    featured: true,
    categorySlug: "skincare",
    images: ["/products/fino-haircare.png"],
  },
  {
    name: "Gentle Centella Cleansing Foam",
    slug: "gentle-centella-cleansing-foam",
    description:
      "A calming, pH-balanced cleansing foam enriched with centella asiatica to soothe sensitive and reactive skin. Gently removes impurities and makeup without stripping the skin's natural moisture.",
    price: 22.0,
    compareAtPrice: null,
    stock: 90,
    featured: false,
    categorySlug: "skincare",
    images: ["/products/korean-skincare.png"],
  },

  // ── Fashion ──────────────────────────────────────────────────────────
  {
    name: "Pastel Pink Oversized Knit Sweater",
    slug: "pastel-pink-oversized-knit-sweater",
    description:
      "Cosy meets chic in this dreamy pastel pink oversized knit sweater. Crafted from soft premium yarn with a relaxed, boxy silhouette — perfect for layering on cool days or wearing slouchy with your favourite jeans.",
    price: 45.0,
    compareAtPrice: null,
    stock: 30,
    featured: true,
    categorySlug: "fashion",
    images: ["/products/outfit-black.png"],
  },
  {
    name: "Satin Slip Dress (Rose Gold)",
    slug: "satin-slip-dress-rose-gold",
    description:
      "An effortlessly elegant satin slip dress in a warm rose gold tone. The fluid, bias-cut silhouette skims the body beautifully — wear it alone for a night out or layer with a knit for an understated everyday look.",
    price: 58.0,
    compareAtPrice: null,
    stock: 25,
    featured: true,
    categorySlug: "fashion",
    images: ["/products/outfit-sage.png"],
  },
  {
    name: "Linen Button-Down Shirt (Cream White)",
    slug: "linen-button-down-shirt-cream",
    description:
      "A breezy, relaxed-fit linen button-down shirt in a soft cream white. Naturally breathable and lightweight — the perfect warm-weather staple that transitions seamlessly from beach to brunch.",
    price: 39.0,
    compareAtPrice: null,
    stock: 40,
    featured: false,
    categorySlug: "fashion",
    images: ["/products/outfit-black.png"],
  },
];

async function main() {
  console.log("Seeding database...");

  const adminPassword = await bcrypt.hash("admin123", 12);
  await prisma.user.upsert({
    where: { email: "admin@bloomboutique.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@bloomboutique.com",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  const demoPassword = await bcrypt.hash("demo1234", 12);
  await prisma.user.upsert({
    where: { email: "demo@bloomboutique.com" },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@bloomboutique.com",
      password: demoPassword,
      role: "USER",
    },
  });

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { image: cat.image },
      create: cat,
    });
  }

  const categoryMap = Object.fromEntries(
    (await prisma.category.findMany()).map((c) => [c.slug, c.id])
  );

  for (const product of products) {
    const { categorySlug, ...data } = product;
    await prisma.product.upsert({
      where: { slug: data.slug },
      update: {
        ...data,
        categoryId: categoryMap[categorySlug],
      },
      create: {
        ...data,
        categoryId: categoryMap[categorySlug],
      },
    });
  }

  // ── Accessories ──────────────────────────────────────────────────────
  const accessoryProducts = [
    {
      name: "Pearl & Gold Jewellery Set",
      slug: "pearl-gold-jewellery-set",
      description:
        "A delicate set featuring freshwater pearl drop earrings, a gold bow pendant necklace, a pearl hair clip, and a thin heart-charm bracelet. Each piece is crafted in 18k gold-plated brass for a timeless, feminine look.",
      price: 42.0,
      compareAtPrice: 58.0,
      stock: 35,
      featured: true,
      categorySlug: "accessories",
      images: ["/products/accessories-jewelry.png"],
    },
    {
      name: "Quilted Pink Chain Bag",
      slug: "quilted-pink-chain-bag",
      description:
        "A chic mini quilted crossbody bag in the softest blush pink with a gold chain strap and twist-lock clasp. Compact enough for essentials yet styled to elevate any outfit — from casual daywear to evening looks.",
      price: 68.0,
      compareAtPrice: 85.0,
      stock: 20,
      featured: true,
      categorySlug: "accessories",
      images: ["/products/accessories-bag.png"],
    },
    {
      name: "Satin Bow Hair Accessory Set",
      slug: "satin-bow-hair-accessory-set",
      description:
        "A dreamy set of hair accessories including blush pink and cream satin scrunchies, pearl-studded snap clips, a satin bow clip, and a pearl headband. The perfect finishing touch for soft, romantic hairstyles.",
      price: 24.0,
      compareAtPrice: null,
      stock: 50,
      featured: true,
      categorySlug: "accessories",
      images: ["/products/accessories-hair.png"],
    },
  ];

  for (const product of accessoryProducts) {
    const { categorySlug, ...data } = product;
    await prisma.product.upsert({
      where: { slug: data.slug },
      update: { ...data, categoryId: categoryMap[categorySlug] },
      create: { ...data, categoryId: categoryMap[categorySlug] },
    });
  }

  console.log("\n✅ Seed completed!");
  console.log("   Products seeded: 12 (3 Makeup · 3 Skincare · 3 Fashion · 3 Accessories)");
  console.log("   Admin: admin@bloomboutique.com / admin123");
  console.log("   Demo:  demo@bloomboutique.com / demo1234");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
