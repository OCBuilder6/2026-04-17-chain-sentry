import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ChainSentry — Blockchain Security Intelligence",
  description: "Real-time blockchain security monitoring and threat detection for protocols, treasuries, and on-chain assets.",
  openGraph: {
    title: "ChainSentry — Blockchain Security Intelligence",
    description: "Monitor your on-chain assets before the next hack drains them.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={geist.className}>{children}</body>
    </html>
  );
}
