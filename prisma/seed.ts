import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const categories = [
  {
    name: "Makeup",
    slug: "makeup",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdd403348?w=600&h=600&fit=crop",
  },
  {
    name: "Skincare",
    slug: "skincare",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=600&fit=crop",
  },
  {
    name: "Fashion",
    slug: "fashion",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=600&fit=crop",
  },
  {
    name: "Accessories",
    slug: "accessories",
    image: "https://images.unsplash.com/photo-1611085587911-99up051c4cb9?w=600&h=600&fit=crop",
  },
];

const products = [
  {
    name: "Rose Gold Lip Gloss",
    slug: "rose-gold-lip-gloss",
    description: "A luxurious, non-sticky lip gloss with a subtle rose gold shimmer. Infused with vitamin E and jojoba oil for all-day hydration and a plump, glossy finish.",
    price: 24.99,
    compareAtPrice: 32.0,
    stock: 50,
    featured: true,
    categorySlug: "makeup",
    images: ["https://images.unsplash.com/photo-1586495777744-44168379e309?w=600&h=800&fit=crop"],
  },
  {
    name: "Blush Dream Palette",
    slug: "blush-dream-palette",
    description: "Twelve dreamy shades of matte and shimmer eyeshadows in soft pinks, roses, and champagnes. Perfect for creating romantic, everyday looks.",
    price: 42.0,
    compareAtPrice: 55.0,
    stock: 30,
    featured: true,
    categorySlug: "makeup",
    images: ["https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&h=800&fit=crop"],
  },
  {
    name: "Velvet Matte Lipstick",
    slug: "velvet-matte-lipstick",
    description: "Long-wearing velvet matte lipstick in our signature dusty rose shade. Creamy formula that glides on smoothly without drying.",
    price: 28.0,
    compareAtPrice: null,
    stock: 45,
    featured: false,
    categorySlug: "makeup",
    images: ["https://images.unsplash.com/photo-1586495777744-44168379e309?w=600&h=800&fit=crop"],
  },
  {
    name: "Glow Serum",
    slug: "glow-serum",
    description: "A lightweight vitamin C serum that brightens and evens skin tone. Leaves your skin radiant with a natural, dewy glow.",
    price: 38.0,
    compareAtPrice: 48.0,
    stock: 60,
    featured: true,
    categorySlug: "skincare",
    images: ["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=800&fit=crop"],
  },
  {
    name: "Rose Water Toner",
    slug: "rose-water-toner",
    description: "Gentle rose water toner that refreshes and balances your skin. Made with pure Bulgarian rose extract.",
    price: 22.0,
    compareAtPrice: null,
    stock: 80,
    featured: false,
    categorySlug: "skincare",
    images: ["https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=800&fit=crop"],
  },
  {
    name: "Silk Sleep Mask",
    slug: "silk-sleep-mask",
    description: "Pure mulberry silk sleep mask in blush pink. Blocks light for restful beauty sleep while being gentle on skin and hair.",
    price: 35.0,
    compareAtPrice: 45.0,
    stock: 25,
    featured: true,
    categorySlug: "skincare",
    images: ["https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=800&fit=crop"],
  },
  {
    name: "Floral Midi Dress",
    slug: "floral-midi-dress",
    description: "Elegant floral midi dress in soft pastel tones. Flowy silhouette with a cinched waist — perfect for brunch dates and garden parties.",
    price: 89.0,
    compareAtPrice: 120.0,
    stock: 15,
    featured: true,
    categorySlug: "fashion",
    images: ["https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=800&fit=crop"],
  },
  {
    name: "Cashmere Cardigan",
    slug: "cashmere-cardigan",
    description: "Luxuriously soft cashmere cardigan in blush pink. A wardrobe staple that pairs beautifully with everything.",
    price: 125.0,
    compareAtPrice: null,
    stock: 20,
    featured: false,
    categorySlug: "fashion",
    images: ["https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop"],
  },
  {
    name: "Pearl Drop Earrings",
    slug: "pearl-drop-earrings",
    description: "Delicate freshwater pearl drop earrings with rose gold hooks. Timeless elegance for any occasion.",
    price: 45.0,
    compareAtPrice: 60.0,
    stock: 40,
    featured: true,
    categorySlug: "accessories",
    images: ["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=800&fit=crop"],
  },
  {
    name: "Quilted Crossbody Bag",
    slug: "quilted-crossbody-bag",
    description: "Chic quilted crossbody bag in soft pink with gold chain strap. Compact yet spacious enough for daily essentials.",
    price: 78.0,
    compareAtPrice: 98.0,
    stock: 18,
    featured: true,
    categorySlug: "accessories",
    images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=800&fit=crop"],
  },
  {
    name: "Silk Scarf",
    slug: "silk-scarf",
    description: "Hand-printed silk scarf featuring delicate cherry blossom motifs. Wear it in your hair, around your neck, or on your bag.",
    price: 55.0,
    compareAtPrice: null,
    stock: 35,
    featured: false,
    categorySlug: "accessories",
    images: ["https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&h=800&fit=crop"],
  },
  {
    name: "Hydrating Face Mask Set",
    slug: "hydrating-face-mask-set",
    description: "Set of 5 sheet masks infused with hyaluronic acid and rose extract. Instant hydration boost for tired skin.",
    price: 18.0,
    compareAtPrice: 25.0,
    stock: 100,
    featured: false,
    categorySlug: "skincare",
    images: ["https://images.unsplash.com/photo-1570194065650-d99fb4b31108?w=600&h=800&fit=crop"],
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

  console.log("Seed completed!");
  console.log("Admin: admin@bloomboutique.com / admin123");
  console.log("Demo:  demo@bloomboutique.com / demo1234");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
