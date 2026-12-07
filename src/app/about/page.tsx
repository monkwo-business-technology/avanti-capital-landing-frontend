import type { Metadata } from "next";
import { Band, FeatureRow, Grid, SectionHeader, Stack, Teaser } from "@credigit/web-ui";

import { ContentIcon } from "@/components/icon";
import { GlassCard, PhotoFill, PhotoFrame } from "@/components/photo";
import { Reveal } from "@/components/reveal";
import { GetStartedCta, ServiceCards, ValuesBand } from "@/components/sections";
import { images, photographers } from "@/content/images";
import { about, company, mission, vision } from "@/content/site";

export const metadata: Metadata = {
  title: "About us",
  description: "Avanti Capital Limited delivers innovative and transparent financial solutions for individuals and businesses.",
};

export default function AboutPage() {
  return (
    <>
      {/* Page header over a full-bleed photo; the overlay keeps the copy above 4.5:1. */}
      <Band theme="xdark" spacing="xlarge" className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-20">
          <PhotoFill name="lagosAerial" priority sizes="100vw" className="object-cover object-center" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-bg via-bg/85 to-bg/50 max-md:bg-bg/85" />
        <div className="max-w-3xl py-10 lg:py-16">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent-200">About us</p>
          <h1 className="mt-3 font-display text-display font-extrabold tracking-tight text-fg">What you need to know</h1>
          <p className="mt-6 text-lead text-fg-muted">{about[0]}</p>
        </div>
      </Band>

      <Band spacing="xlarge">
        <Reveal>
          <FeatureRow
            eyebrow="Our approach"
            title="Guided by values, built on trust"
            description={about[1]}
            mediaFrame="none"
            media={
              <div className="relative">
                <PhotoFrame name="teamLaptop" sizes="(min-width: 1024px) 45vw, 100vw" aspect="aspect-[4/3]" />
                <GlassCard className="absolute bottom-4 left-4 max-w-xs sm:left-8">
                  <p className="font-display text-base font-bold tracking-tight text-fg">
                    {company.name} — {company.tagline}.
                  </p>
                </GlassCard>
              </div>
            }
          >
            <p className="text-fg-muted">{about[2]}</p>
            <p className="mt-4 font-display text-subtitle font-bold tracking-tight text-fg">Let us help you turn your financial aspirations into reality.</p>
          </FeatureRow>
        </Reveal>
      </Band>

      <Band theme="light" spacing="xlarge" background="radial">
        <Grid columns={{ base: 1, md: 2 }} gap="medium">
          <Reveal className="h-full">
            <Teaser eyebrow="Mission" title="Why we exist" description={mission} icon={<ContentIcon name="target" />} surface="raised" titleAs="h2" className="h-full" />
          </Reveal>
          <Reveal className="h-full" delay={80}>
            <Teaser eyebrow="Vision" title="Where we're going" description={vision} icon={<ContentIcon name="sparkles" />} surface="raised" titleAs="h2" className="h-full" />
          </Reveal>
        </Grid>
      </Band>

      <ValuesBand />

      <Band spacing="xlarge">
        <Stack gap="xlarge">
          <Reveal>
            <SectionHeader eyebrow="What we specialise in" title="Four ways we can help" size="large" />
          </Reveal>
          <ServiceCards />
          <p className="text-xs text-fg-subtle">
            Photography: illustrative stock images from Pexels by {photographers.join(", ")} (Pexels License). People shown are not Avanti staff or clients.{" "}
            <span className="sr-only">{Object.keys(images).length} images.</span>
          </p>
        </Stack>
      </Band>
      <GetStartedCta />
    </>
  );
}
