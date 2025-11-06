import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "National NCD Portal - Ministry of Health and Family Welfare",
  description: "National Programme for Prevention and Control of Non-Communicable Diseases",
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
