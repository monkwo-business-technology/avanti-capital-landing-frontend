import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Band, Button, FeatureRow, Hero, List, SectionHeader, Stack } from "@credigit/web-ui";

import { ContentIcon } from "@/components/icon";
import { GlassCard, PhotoFrame } from "@/components/photo";
import { Reveal } from "@/components/reveal";
import { GetStartedCta, ReasonsGrid, ValuesBand } from "@/components/sections";
import { reasonImages } from "@/content/images";
import { reasons } from "@/content/site";

export const metadata: Metadata = {
  title: "Why choose us",
  description: "Customer-centric, transparent, innovative and reliable: why individuals and businesses choose Avanti Capital Limited.",
};

export default function WhyChooseUsPage() {
  return (
    <>
      <Hero
        theme="xdark"
        background="grid"
        spacing="xlarge"
        eyebrow="Why choose us"
        title="Why choose Avanti Capital Limited?"
        description="We don't just provide loans; we offer tailored financial solutions that empower you to achieve your goals. Here's why we stand out."
        actions={
          <>
            <Button href="/contact" size="large" iconAfter={<ArrowRight className="size-5" />}>
              Talk to our team
            </Button>
            <Button href="/services" size="large" variant="tertiary">
              Explore services
            </Button>
          </>
        }
        media={
          <PhotoFrame
            name="waterfrontTower"
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            aspect="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]"
            radius="rounded-5xl"
            overlay={
              <GlassCard className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-80">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-fg-subtle">Our promise</p>
                <p className="mt-2 font-display text-lg font-bold tracking-tight text-fg">No hidden fees, no surprises — clear and straightforward terms.</p>
              </GlassCard>
            }
          />
        }
      />

      <Band spacing="xlarge">
        <Stack gap="xlarge">
          <Reveal>
            <SectionHeader eyebrow="At a glance" title="Six reasons clients work with us" align="center" size="large" />
          </Reveal>
          <ReasonsGrid />
        </Stack>
      </Band>

      <Band theme="light" spacing="xlarge" background="radial">
        <Stack gap="xlarge">
          <Reveal>
            <SectionHeader eyebrow="In practice" title="What each promise means for you" description="Our commitments only matter if you can feel them in every interaction." size="large" />
          </Reveal>
          {reasons.map((r, i) => (
            <Reveal key={r.title}>
              <FeatureRow
                reverse={i % 2 === 1}
                eyebrow={`0${i + 1}`}
                title={r.title}
                description={r.description}
                mediaFrame="none"
                titleAs="h3"
                media={
                  <PhotoFrame
                    name={reasonImages[i]}
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    aspect="aspect-[16/11]"
                    overlay={
                      <GlassCard className="absolute left-4 top-4 flex items-center gap-3 px-4 py-3">
                        <span className="grid size-9 place-items-center rounded-xl bg-accent-50 text-accent-700 squircle">
                          <ContentIcon name={r.icon} className="size-5" />
                        </span>
                        <span className="text-sm font-semibold text-fg">{r.title}</span>
                      </GlassCard>
                    }
                  />
                }
              >
                <List variant="check" spacing="small" items={r.forYou} />
              </FeatureRow>
            </Reveal>
          ))}
        </Stack>
      </Band>

      <ValuesBand />
      <GetStartedCta />
    </>
  );
}
