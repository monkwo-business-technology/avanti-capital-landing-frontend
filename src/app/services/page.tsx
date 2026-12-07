import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Band, Button, FeatureRow, Hero, List, SectionHeader, Stack } from "@credigit/web-ui";

import { ContentIcon } from "@/components/icon";
import { GlassCard, PhotoFrame } from "@/components/photo";
import { Reveal } from "@/components/reveal";
import { GetStartedCta, ProcessBand, ServiceCards } from "@/components/sections";
import { serviceImages } from "@/content/images";
import { portalUrl, services } from "@/content/site";

export const metadata: Metadata = {
  title: "Our services",
  description: "Money lending, fund raising, fund management and business advisory services from Avanti Capital Limited.",
};

export default function ServicesPage() {
  return (
    <>
      <Hero
        theme="xdark"
        background="radial"
        align="center"
        eyebrow="What do we do?"
        title="Our services"
        description="At Avanti Capital Limited, we offer a range of financial solutions tailored to meet your needs."
        actions={
          <Button href="/contact" size="large" iconAfter={<ArrowRight className="size-5" />}>
            Discuss your needs
          </Button>
        }
      />

      <Band theme="light" spacing="large">
        <ServiceCards />
      </Band>

      {services.map((s, i) => (
        <Band key={s.id} id={s.id} theme={i % 2 === 0 ? "xlight" : "light"} spacing="xlarge" className="scroll-mt-20">
          <Reveal>
            <FeatureRow
              reverse={i % 2 === 1}
              eyebrow={`Service 0${i + 1}`}
              title={s.title}
              description={`${s.summary} ${s.intro}`}
              mediaFrame="none"
              media={
                <div className="relative">
                  <PhotoFrame name={serviceImages[s.id]} sizes="(min-width: 1024px) 45vw, 100vw" aspect="aspect-[3/4] sm:aspect-[4/3]" />
                  <GlassCard className={`absolute bottom-4 left-4 right-4 sm:max-w-sm ${i % 2 === 0 ? "sm:left-auto sm:right-6" : "sm:left-6 sm:right-auto"}`}>
                    <div className="flex items-center gap-3">
                      <span className="grid size-9 place-items-center rounded-xl bg-accent-50 text-accent-700 squircle">
                        <ContentIcon name={s.icon} className="size-5" />
                      </span>
                      <p className="font-display text-base font-bold tracking-tight text-fg">How we help</p>
                    </div>
                    <List variant="ordered" spacing="small" items={s.howWeHelp} className="mt-3 text-sm" />
                  </GlassCard>
                </div>
              }
            >
              <Stack gap="medium">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-fg-subtle">Who it&apos;s for</p>
                <List variant="check" spacing="small" items={s.forWho} />
                <div className="flex flex-wrap gap-3 pt-2">
                  {s.id === "money-lending" && portalUrl ? (
                    <Button href={`${portalUrl}/login`} iconAfter={<ArrowRight className="size-4" />}>
                      Apply for a loan
                    </Button>
                  ) : (
                    <Button href={`/contact?service=${s.id}`} iconAfter={<ArrowRight className="size-4" />}>
                      Enquire now
                    </Button>
                  )}
                  <Button href="/contact" variant="tertiary">
                    Ask a question
                  </Button>
                </div>
              </Stack>
            </FeatureRow>
          </Reveal>
        </Band>
      ))}

      <ProcessBand theme="light" />
      <Band spacing="large" containerSize="medium">
        <Reveal>
          <SectionHeader
            eyebrow="Clear terms"
            title="Fees and refunds, explained up front"
            description="Our refund and returns policy sets out how repayments, fees and refunds are handled for every service."
            action={
              <Button href="/refund-policy" variant="tertiary">
                Read the policy
              </Button>
            }
          />
        </Reveal>
      </Band>
      <GetStartedCta />
    </>
  );
}
