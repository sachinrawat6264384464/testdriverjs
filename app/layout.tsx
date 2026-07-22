import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HomeSync — Enterprise SaaS Dashboard",
  description:
    "HomeSync is a modern enterprise SaaS dashboard with Driver.js interactive onboarding inspired by Notion, Linear, HubSpot, and Atlassian.",
  keywords: ["SaaS", "Dashboard", "HomeSync", "Organizations", "Analytics"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
