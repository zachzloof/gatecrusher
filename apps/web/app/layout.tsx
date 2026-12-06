import type { Metadata, Viewport } from "next";
import { Archivo, Courier_Prime } from "next/font/google";
import type { ReactNode } from "react";
import { Nav } from "@/components/nav";
import { SystemStatusBanner } from "@/components/system-status-banner";
import "./globals.css";

// Archivo carries the UI and, at its wide end, the stamped headings: hence the width axis.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// Typewriter numerals and data, as on a typed white label.
const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-courier-prime",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Gatecrusher",
    template: "%s — Gatecrusher",
  },
  description: "Classify a SoundCloud playlist and work through its free-download gates.",
};

export const viewport: Viewport = {
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${courierPrime.variable}`}>
      <body>
        <div className="flex min-h-dvh flex-col sm:flex-row">
          <Nav />
          {/* Bottom padding keeps content clear of the mobile bottom bar. */}
          <div className="flex min-w-0 flex-1 flex-col pb-14 sm:pb-0">
            <SystemStatusBanner />
            <main className="mx-auto w-full max-w-content flex-1 px-4 py-6 lg:px-6">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
