import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flat Finder",
  description: "Interactive real estate flat finder for facade selection, filters, and apartment details."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
