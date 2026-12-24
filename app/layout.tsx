import type { Metadata, Viewport } from "next";
import { Fraunces, Kalam } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { PortfolioShell } from "@/components/PortfolioShell";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
  fallback: ["Iowan Old Style", "Palatino Linotype", "Georgia", "serif"],
});

const allo = localFont({
  src: [
    { path: "./fonts/AlloVariable.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/Allo-Oblique.woff2", weight: "400", style: "italic" },
    { path: "./fonts/Allo-MediumOblique.woff2", weight: "500", style: "italic" },
    { path: "./fonts/Allo-BoldOblique.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-allo",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
});

const kalam = Kalam({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-kalam",
  display: "swap",
  fallback: ["Bradley Hand", "Segoe Print", "cursive"],
});

export const metadata: Metadata = {
  title: {
    default: "SleepyEyesRetro | Developer Portfolio",
    template: "%s | SleepyEyesRetro",
  },
  description:
    "Creative frontend developer portfolio focused on brand-led digital experiences, product thinking, and polished interface design.",
  openGraph: {
    title: "SleepyEyesRetro | Developer Portfolio",
    description:
      "Creative developer portfolio focused on polished interfaces, product systems, and thoughtful motion.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SleepyEyesRetro",
    description: "Creative developer portfolio",
  },
};

export const viewport: Viewport = {
  themeColor: "#efeae0",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-night="off"
      className={`${fraunces.variable} ${allo.variable} ${kalam.variable}`}
    >
      <body>
        <PortfolioShell>{children}</PortfolioShell>
      </body>
    </html>
  );
}
