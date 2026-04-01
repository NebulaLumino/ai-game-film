import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Game Film Analyzer",
  description: "Deep analysis of game footage with tactical breakdowns and performance insights",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white min-h-screen">{children}</body>
    </html>
  );
}
