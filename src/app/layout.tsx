import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "NBO Gossip",
    template: "%s | NBO Gossip",
  },
  description:
    "Kenyan entertainment news covering celebrities, music, influencers, television, lifestyle, and viral stories.",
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
