import type { Metadata } from "next";
import type { ReactNode } from "react";
import { contact } from "@/data/information";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-alpha-nine-77.vercel.app"),
  title: `${contact.name} — Application Developer`,
  description: "Kongphob Kongsan’s portfolio of web applications, full-stack projects, and student engineering work.",
  openGraph: {
    type: "website",
    siteName: "Kongphob Kongsan",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
