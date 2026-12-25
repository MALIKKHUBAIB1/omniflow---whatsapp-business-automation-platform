import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OmniFlow - WhatsApp Business Automation Platform",
  description:
    "Enterprise-grade multi-tenant WhatsApp Business Automation platform featuring shared team inbox, visual chatbot builder, Meta broadcast campaigns, AI Copilot, catalog CRM, and super admin operations.",
  openGraph: {
    title: "OmniFlow - WhatsApp Business Automation Platform",
    description:
      "Enterprise-grade multi-tenant WhatsApp Business Automation platform featuring shared team inbox, visual chatbot builder, Meta broadcast campaigns, AI Copilot, catalog CRM, and super admin operations.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
