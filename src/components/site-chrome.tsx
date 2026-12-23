"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Button, Logo, Navbar, PageFooter, Site } from "@credigit/web-ui";

import { company, nav, portalUrl, services } from "@/content/site";

/** Public site frame: sticky navigation, skip link, main landmark and footer. */
export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  return (
    <Site
      header={
        <Navbar
          logo={
            <Link href="/" aria-label={`${company.name} — home`} className="inline-flex items-center">
              <Logo variant="horizontal" size="medium" />
            </Link>
          }
          links={nav.map((n) => ({ ...n, active: isActive(n.href) }))}
          linkComponent={Link}
          actions={
            <>
              {portalUrl ? (
                <Button href={`${portalUrl}/login`} variant="tertiary" size="small">
                  Client portal
                </Button>
              ) : null}
              <Button as={Link} href="/contact" size="small">
                Get started
              </Button>
            </>
          }
        />
      }
      footer={
        <PageFooter
          logo={<Logo variant="horizontal" tone="reverse" size="medium" />}
          tagline={`${company.name} — ${company.tagline}.`}
          linkComponent={Link}
          columns={[
            { title: "Services", links: services.map((s) => ({ label: s.title, href: `/services#${s.id}` })) },
            {
              title: "Company",
              links: [
                { label: "About us", href: "/about" },
                { label: "Why choose us", href: "/why-choose-us" },
                { label: "Contact us", href: "/contact" },
              ],
            },
            {
              title: "Get in touch",
              links: [
                { label: company.phone, href: company.phoneHref },
                { label: company.email, href: `mailto:${company.email}` },
                { label: company.infoEmail, href: `mailto:${company.infoEmail}` },
                { label: "17, Adefolu Drive, Allen, Ikeja, Lagos", href: company.mapHref },
              ],
            },
          ]}
          legal={`Copyright © ${new Date().getFullYear()} ${company.name}. All rights reserved. Photography: illustrative stock images from Pexels.`}
          bottomLinks={[{ label: "Refund and returns policy", href: "/refund-policy" }]}
        />
      }
    >
      {children}
    </Site>
  );
}
