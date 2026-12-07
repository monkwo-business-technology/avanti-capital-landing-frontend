import type { Metadata } from "next";
import type { ReactNode } from "react";
import { brandBootScript, brandStorageKey } from "@credigit/web-ui";

import { SiteChrome } from "@/components/site-chrome";
import tenant from "@/config/tenant.json";
import { company, siteUrl } from "@/content/site";
import { Providers } from "./providers";
import "./globals.css";

const description = "Avanti Capital Limited provides individuals and businesses with accessible, transparent and innovative financial solutions: loans, fund raising, fund management and business advisory services.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${company.name} — ${company.tagline}`, template: `%s · ${company.name}` },
  description,
  icons: { icon: tenant.brand.logos.symbol },
  openGraph: { type: "website", siteName: company.name, title: `${company.name} — ${company.tagline}`, description, images: [{ url: tenant.brand.logos.horizontal }] },
  twitter: { card: "summary", title: company.name, description },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: brandBootScript(brandStorageKey(tenant.id)) }} />
        {/* Enables scroll-reveal styles only when JavaScript runs (content stays visible otherwise). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Providers>
          <SiteChrome>{children}</SiteChrome>
        </Providers>
      </body>
    </html>
  );
}
