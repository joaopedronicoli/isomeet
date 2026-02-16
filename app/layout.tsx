import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ISOMEET - Meet. Collaborate. Hire.",
  description:
    "Instantly connect, collaborate, and work with verified talents — all in one seamless space.",
  openGraph: {
    title: "ISOMEET - Meet. Collaborate. Hire.",
    description:
      "Instantly connect, collaborate, and work with verified talents — all in one seamless space.",
    url: "https://isomeet.pelg.com.br",
    siteName: "ISOMEET",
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
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
