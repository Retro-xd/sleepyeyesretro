import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { PortfolioShell } from "@/components/PortfolioShell";
import "./globals.css";

const instrumentSerif = localFont({
  src: [
    { path: "./fonts/instrument-serif-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
  fallback: ["Iowan Old Style", "Palatino Linotype", "Georgia", "serif"],
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-var.woff2",
  weight: "300 700",
  variable: "--font-grotesk",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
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
      className={`${instrumentSerif.variable} ${spaceGrotesk.variable}`}
    >
      <body>
        <PortfolioShell>{children}</PortfolioShell>
      </body>
    </html>
  );
}
