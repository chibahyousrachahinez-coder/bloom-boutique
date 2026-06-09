import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full gradient-blush">
        <span className="font-serif text-3xl text-white">404</span>
      </div>
      <h1 className="mt-6 font-serif text-4xl font-bold">Page Not Found</h1>
      <p className="mt-4 max-w-sm text-muted-foreground">
        We couldn&apos;t find the page you were looking for. It may have moved or doesn&apos;t exist.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/">
          <Button>Go Home</Button>
        </Link>
        <Link href="/shop">
          <Button variant="outline">Browse Shop</Button>
        </Link>
      </div>
    </div>
  );
}
