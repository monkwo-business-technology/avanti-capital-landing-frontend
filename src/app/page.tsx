import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Band, Button, FeatureRow, Hero, List, SectionHeader, Stack } from "@credigit/web-ui";

import { ContentIcon } from "@/components/icon";
import { GlassCard, PhotoFrame } from "@/components/photo";
import { Reveal } from "@/components/reveal";
import { FaqBand, GetStartedCta, ProcessBand, ReasonsGrid, ServiceCards, ValuesBand } from "@/components/sections";
import { company, mission, portalUrl, services, values, vision } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <Hero
        theme="xdark"
        background="radial"
        spacing="xlarge"
        eyebrow={`Welcome to ${company.name}`}
        title={
          <>
            Your home of <span className="text-accent-300">financial solutions</span>
          </>
        }
        description={company.intro}
        actions={
          <>
            {portalUrl ? (
              <Button href={`${portalUrl}/login`} size="large" iconAfter={<ArrowRight className="size-5" />}>
                Apply for a loan
              </Button>
            ) : null}
            <Button href="/services#fund-management" size="large" variant="tertiary">
              Invest with us
            </Button>
            <Button href="/contact" size="large" variant="text">
              Contact us
            </Button>
          </>
        }
        footnote={
          <List
            variant="inline"
            spacing="small"
            items={["No hidden fees", "Tailored solutions", "Individuals & businesses"].map((t) => (
              <span key={t} className="inline-flex items-center gap-2">
                <CheckCircle2 aria-hidden="true" className="size-4 text-accent-300" />
                {t}
              </span>
            ))}
          />
        }
        media={
          <PhotoFrame
            name="officeMeeting"
            priority
            sizes="(min-width: 1024px) 48vw, 100vw"
            aspect="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[5/6]"
            radius="rounded-5xl"
            overlay={
              <>
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-primary-900/50 via-transparent to-transparent" />
                <GlassCard className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-80">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-fg-subtle">What we do</p>
                  <ul className="mt-3 space-y-2.5">
                    {services.map((s) => (
                      <li key={s.id}>
                        <a href={`/services#${s.id}`} className="flex items-center gap-3 rounded-2xl text-sm font-semibold text-fg hover:text-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent-50 text-accent-700 squircle">
                            <ContentIcon name={s.icon} className="size-4" />
                          </span>
                          {s.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
                <GlassCard className="absolute right-4 top-4 hidden items-center gap-3 px-4 py-3 sm:flex">
                  <span className="grid size-9 place-items-center rounded-xl bg-success-soft text-success-strong squircle">
                    <ShieldCheck aria-hidden="true" className="size-5" />
                  </span>
                  <span className="text-sm font-semibold text-fg">No hidden fees</span>
                </GlassCard>
              </>
            }
          />
        }
      />

      <Band spacing="xlarge">
        <Stack gap="xlarge">
          <Reveal>
            <SectionHeader
              eyebrow="Why choose Avanti Capital"
              title="More than a loan — a partner for your goals"
              description="We don't just provide loans; we offer tailored financial solutions that empower you to achieve your goals."
              align="center"
              size="large"
              action={
                <Button href="/why-choose-us" variant="tertiary" iconAfter={<ArrowRight className="size-4" />}>
                  Why clients choose us
                </Button>
              }
            />
          </Reveal>
          <ReasonsGrid />
        </Stack>
      </Band>

      <Band theme="light" spacing="xlarge" background="radial">
        <Stack gap="xlarge">
          <Reveal>
            <SectionHeader eyebrow="Our services" title="Financial solutions tailored to you" description="A range of services for individuals and businesses — from capital to expert guidance." size="large" />
          </Reveal>
          <ServiceCards />
        </Stack>
      </Band>

      <ProcessBand />
      <ValuesBand />

      <Band spacing="xlarge">
        <Stack gap="xlarge">
          <Reveal>
            <FeatureRow
              eyebrow="Our mission"
              title="Empowering growth with trust and simplicity"
              description={mission}
              mediaFrame="none"
              media={
                <div className="relative">
                  <PhotoFrame name="professionals" sizes="(min-width: 1024px) 45vw, 100vw" aspect="aspect-[4/3]" />
                  <GlassCard className="absolute bottom-4 right-4 max-w-xs sm:right-8">
                    <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent-700">Our values</p>
                    <p className="mt-2 font-display text-lg font-bold tracking-tight text-fg">{values.map((v) => v.title).join(" · ")}</p>
                  </GlassCard>
                </div>
              }
            />
          </Reveal>
          <Reveal>
            <FeatureRow
              reverse
              eyebrow="Our vision"
              title="Transforming lives and businesses"
              description={vision}
              mediaFrame="none"
              media={
                <div className="relative">
                  <PhotoFrame name="lagosAerial" sizes="(min-width: 1024px) 45vw, 100vw" aspect="aspect-[4/3]" />
                  <GlassCard className="absolute bottom-4 left-4 max-w-xs sm:left-8">
                    <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent-700">Find us</p>
                    <p className="mt-2 text-sm font-semibold text-fg">{company.address}</p>
                  </GlassCard>
                </div>
              }
            />
          </Reveal>
        </Stack>
      </Band>

      <FaqBand />
      <GetStartedCta />
    </>
  );
}
