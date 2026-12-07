import type { Metadata } from "next";
import { Band, Card, CardContent, Hero, Stack } from "@credigit/web-ui";

import { ContactTiles } from "@/components/sections";
import { company, refundPolicy } from "@/content/site";

export const metadata: Metadata = {
  title: "Refund and returns policy",
  description: "How Avanti Capital Limited handles repayments, fees, refunds and disputes.",
};

export default function RefundPolicyPage() {
  return (
    <>
      <Hero
        theme="dark"
        eyebrow="Policy"
        title="Refund and returns policy"
        description={`At ${company.name}, we are committed to ensuring transparency and fairness in all financial transactions. This policy outlines the terms and conditions regarding refunds and returns of payments made to the company.`}
      />
      <Band spacing="xlarge" containerSize="medium">
        <Stack gap="medium">
          {refundPolicy.map((section, i) => (
            <Card key={section.title} variant="filled" radius="large" padding="large">
              <CardContent>
                <h2 className="font-display text-subtitle font-bold tracking-tight text-fg">
                  {i + 1}. {section.title}
                </h2>
                {section.body.map((p) => (
                  <p key={p} className="mt-3 text-fg-muted">
                    {p}
                  </p>
                ))}
              </CardContent>
            </Card>
          ))}
          <h2 className="pt-6 font-display text-title font-bold tracking-tight text-fg">Questions about a refund?</h2>
          <ContactTiles />
        </Stack>
      </Band>
    </>
  );
}
