import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  ActionBlocks,
  Band,
  Button,
  Card,
  CardContent,
  CardMedia,
  Grid,
  List,
  SectionHeader,
  Stack,
  Steps,
  Teaser,
} from "@credigit/web-ui";

import { serviceImages } from "@/content/images";
import { company, faqs, journey, portalUrl, reasons, services, values } from "@/content/site";
import { ContentIcon } from "./icon";
import { PhotoFill } from "./photo";
import { Reveal } from "./reveal";

const lift = "transition duration-200 ease-out motion-safe:hover:-translate-y-0.5 hover:shadow-md";

/** Six reasons to choose Avanti (home + why-choose-us). */
export function ReasonsGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <Grid columns={{ base: 1, md: 2, lg: 3 }} gap="medium">
      {reasons.map((r, i) => (
        <Reveal key={r.title} delay={(i % 3) * 80} className="h-full">
          <Teaser icon={<ContentIcon name={r.icon} />} title={r.title} description={r.description} surface="sunken" titleAs="h3" className={`h-full ${lift}`}>
            {detailed ? <List variant="check" spacing="small" items={r.forYou} className="mt-4" /> : null}
          </Teaser>
        </Reveal>
      ))}
    </Grid>
  );
}

/** Four services as photo cards (CardMedia) linking to their section on /services. */
export function ServiceCards() {
  return (
    <Grid columns={{ base: 1, sm: 2, lg: 4 }} gap="medium">
      {services.map((s, i) => (
        <Reveal key={s.id} delay={i * 80} className="h-full">
          <Card href={`/services#${s.id}`} interactive variant="elevated" radius="xlarge" padding="medium" className="group h-full squircle">
            <CardMedia aspectRatio="4 / 3" className="relative">
              <PhotoFill name={serviceImages[s.id]} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]" />
            </CardMedia>
            <CardContent>
              <Stack gap="small" className="pt-5">
                <span className="grid size-11 place-items-center rounded-2xl bg-accent-50 text-accent-700 squircle">
                  <ContentIcon name={s.icon} className="size-5" />
                </span>
                <h3 className="font-display text-subtitle font-bold tracking-tight text-fg">{s.title}</h3>
                <p className="text-sm text-fg-muted">{s.summary}</p>
                <span className="inline-flex items-center gap-1 pt-1 text-sm font-semibold text-link">
                  Learn more <ArrowRight aria-hidden="true" className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5" />
                </span>
              </Stack>
            </CardContent>
          </Card>
        </Reveal>
      ))}
    </Grid>
  );
}

/** Core values on a dark band. */
export function ValuesBand() {
  return (
    <Band theme="dark" spacing="xlarge" background="grid">
      <Stack gap="xlarge">
        <Reveal>
          <SectionHeader
            eyebrow="Our core values"
            title="Principles behind every decision"
            description="Diligence, Integrity, Simplicity, Transparency and Innovations shape how we work with every client."
            align="center"
            size="large"
          />
        </Reveal>
        <Grid columns={{ base: 1, sm: 2, lg: 3 }} gap="medium">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={(i % 3) * 80} className="h-full">
              <Card variant="filled" radius="xlarge" padding="large" className={`h-full squircle ring-1 ring-line/60 ${lift}`}>
                <CardContent>
                  <Stack gap="small">
                    <span className="grid size-12 place-items-center rounded-2xl bg-accent-500/20 text-accent-200 ring-1 ring-accent-400/30 squircle">
                      <ContentIcon name={v.icon} />
                    </span>
                    <h3 className="font-display text-subtitle font-bold tracking-tight text-fg">{v.title}</h3>
                    <p className="text-sm text-fg-muted">{v.description}</p>
                  </Stack>
                </CardContent>
              </Card>
            </Reveal>
          ))}
          <Reveal delay={160} className="h-full">
            <Teaser
              eyebrow="About us"
              title="Get to know Avanti Capital"
              description="Our mission, our vision and how we work with clients."
              href="/about"
              cta="Read our story"
              icon={<ContentIcon name="users" />}
              surface="raised"
              titleAs="h3"
              className={`h-full ${lift}`}
            />
          </Reveal>
        </Grid>
      </Stack>
    </Band>
  );
}

/** Client journey steps on an accent-washed band. */
export function ProcessBand({ theme = "xlight" as const }: { theme?: "xlight" | "light" }) {
  return (
    <Band theme={theme} spacing="xlarge" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-accent-500/10 via-transparent to-transparent" />
      <Stack gap="xlarge">
        <Reveal>
          <SectionHeader
            eyebrow="How it works"
            title="From first conversation to funding"
            description="A simple, transparent process — you always know what happens next."
            align="center"
            size="large"
          />
        </Reveal>
        <Reveal>
          <div className="rounded-5xl bg-surface p-6 shadow-md ring-1 ring-line squircle sm:p-10">
            <Steps orientation="horizontal" items={journey.map((p, i) => ({ title: p.title, description: p.description, meta: `Step ${i + 1}`, status: "upcoming" }))} />
          </div>
        </Reveal>
      </Stack>
    </Band>
  );
}

export function FaqBand({ theme = "light" as const }: { theme?: "xlight" | "light" }) {
  return (
    <Band theme={theme} spacing="xlarge" containerSize="medium">
      <Stack gap="large">
        <Reveal>
          <SectionHeader eyebrow="FAQs" title="Questions, answered" description={`Can't find what you need? Call ${company.phone} or email ${company.email}.`} align="center" size="large" />
        </Reveal>
        <Accordion type="single" collapsible variant="boxed" defaultValue="faq-0">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`} title={f.q}>
              <p className="text-fg-muted">{f.a}</p>
            </AccordionItem>
          ))}
        </Accordion>
      </Stack>
    </Band>
  );
}

/** Closing call to action over a full-bleed photo with a dark overlay (text sits on the near-solid side). */
export function GetStartedCta() {
  return (
    <Band theme="xdark" spacing="xlarge" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <PhotoFill name="handshake" sizes="100vw" className="object-cover object-center" />
      </div>
      {/* Overlay: solid on the copy side, lighter over the photo — keeps body text well above 4.5:1. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-bg via-bg/90 to-bg/55 max-md:bg-bg/85" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-accent-500/25 via-transparent to-transparent" />
      <Reveal>
        <div className="max-w-2xl py-6">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent-200">Let&apos;s talk</p>
          <h2 className="mt-3 font-display text-headline font-bold tracking-tight text-fg">Ready to take the next step?</h2>
          <p className="mt-4 text-lead text-fg-muted">Tell us what you&apos;re planning. Our team will guide you to the right solution — with clear terms from day one.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact" size="large" iconAfter={<ArrowRight className="size-5" />}>
              Contact us
            </Button>
            {portalUrl ? (
              <Button href={`${portalUrl}/login`} size="large" variant="tertiary">
                Client portal
              </Button>
            ) : null}
          </div>
        </div>
      </Reveal>
    </Band>
  );
}

/** Phone, emails and address as action tiles. */
export function ContactTiles({ columns = 2 }: { columns?: 1 | 2 }) {
  return (
    <ActionBlocks
      columns={columns}
      items={[
        { title: "Call us", description: company.phone, icon: <Phone className="size-6" />, href: company.phoneHref },
        { title: "Email customer care", description: company.email, icon: <Mail className="size-6" />, href: `mailto:${company.email}` },
        { title: "Email general enquiries", description: company.infoEmail, icon: <Mail className="size-6" />, href: `mailto:${company.infoEmail}` },
        { title: "Visit us", description: company.address, icon: <MapPin className="size-6" />, href: company.mapHref },
      ]}
    />
  );
}
