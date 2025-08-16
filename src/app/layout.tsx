import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "George's Portfolio",
  description: "George's portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}