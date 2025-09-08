import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Real Madrid CF | Official Website",
  description: "Real Madrid CF | Official Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
