import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JSN Midlands — International Trading & Procurement",
  description: "Trusted cross-border procurement for industrial machinery across India & Africa.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
