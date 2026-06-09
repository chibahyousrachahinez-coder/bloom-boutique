import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, Quicksand } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";
import "./globals.css";
import { Providers } from "@/components/providers";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Bloom Boutique — Fashion & Beauty",
    template: "%s | Bloom Boutique",
  },
  description:
    "Discover curated fashion and beauty products at Bloom Boutique. Shop makeup, skincare, fashion, and accessories with a touch of elegance.",
  openGraph: {
    title: "Bloom Boutique — Fashion & Beauty",
    description: "Your destination for curated fashion and beauty.",
    siteName: "Bloom Boutique",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${quicksand.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
