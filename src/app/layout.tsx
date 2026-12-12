import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import Script from "next/script";
import { Navbar } from "@/shared/components/layout";
import { siteConfig } from "@/shared/config/site";
import "@/shared/styles/globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: {
    icon: siteConfig.logoPath,
    apple: siteConfig.logoPath,
  },
};

export interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${inter.variable}`}
    >
      <body suppressHydrationWarning className="relative min-h-screen">
        <Script id="scroll-restoration" strategy="beforeInteractive">
          {`if('scrollRestoration' in history){history.scrollRestoration='manual';}if(location.hash){history.replaceState(null,'',location.pathname+location.search);}window.scrollTo(0,0);`}
        </Script>

        {/* Fixed Bryl Lim style top-right corner dot grid pattern */}
        <div
          className="fixed top-0 right-0 w-[700px] h-[700px] pointer-events-none z-0 opacity-80"
          style={{
            backgroundImage:
              "radial-gradient(var(--dot-color, rgba(15, 23, 42, 0.16)) 1.2px, transparent 1.2px)",
            backgroundSize: "18px 18px",
            maskImage:
              "radial-gradient(circle at top right, black 30%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(circle at top right, black 30%, transparent 75%)",
          }}
        />
        <div className="relative z-10">
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  );
}
