import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vinit Kumar | Technology Architect",
  description:
    "Enterprise architect portfolio blending strategic leadership and modern engineering delivery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
