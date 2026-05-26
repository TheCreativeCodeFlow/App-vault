import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Application Vault",
  description: "Premium secure application vault",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
