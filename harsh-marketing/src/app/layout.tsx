import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TileNova | AI Tile & Interior Visualization | Powered by Harsh Marketing",
  description:
    "Visualize. Transform. Experience. AI-powered floor and wall tile visualization for luxury interiors, powered by Harsh Marketing.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#FAF8F5] text-[#1A1A1A] antialiased selection:bg-[#D4AF37]/20 selection:text-[#1A1A1A]">
        {children}
      </body>
    </html>
  );
}
