import type { Metadata } from "next";
import { Suspense } from "react";
import { Band, Card, CardContent, CardHeader, CardTitle, Grid, Hero, Stack } from "@credigit/web-ui";

import { EnquiryForm } from "@/components/enquiry-form";
import { GlassCard, PhotoFrame } from "@/components/photo";
import { ContactTiles, FaqBand } from "@/components/sections";
import { company } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Get in touch with ${company.name}: call ${company.phone}, email ${company.email} or ${company.infoEmail}, or visit us in Ikeja, Lagos.`,
};

export default function ContactPage() {
  return (
    <>
      <Hero
        theme="xdark"
        background="radial"
        align="center"
        eyebrow="Contact us"
        title="Get in touch with us!"
        description="Tell us about your plans — a loan, raising capital, managing funds or business advice. Our team will guide you through the next steps."
      />
      <Band spacing="xlarge" className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-accent-500/10 via-transparent to-transparent" />
        <Grid columns={{ base: 1, lg: 2 }} gap="large">
          <Card variant="elevated" radius="xlarge" padding="large" className="squircle lg:-mt-24">
            <CardHeader>
              <CardTitle>Send a message</CardTitle>
            </CardHeader>
            <CardContent>
              <Suspense>
                <EnquiryForm />
              </Suspense>
            </CardContent>
          </Card>
          <Stack gap="medium">
            <div className="relative pb-6">
              <PhotoFrame name="conversation" sizes="(min-width: 1024px) 45vw, 100vw" aspect="aspect-[16/10]" />
              <GlassCard className="absolute -bottom-1 left-4 right-4 sm:right-auto sm:max-w-sm">
                <p className="font-display text-base font-bold tracking-tight text-fg">Prefer to talk it through?</p>
                <p className="mt-1 text-sm text-fg-muted">Reach our customer care team by phone or email, or visit our office.</p>
              </GlassCard>
            </div>
            <ContactTiles columns={1} />
          </Stack>
        </Grid>
      </Band>
      <FaqBand />
    </>
  );
}
