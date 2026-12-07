"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Button, Field, Form, FormActions, Grid, Input, Select, showResult, Textarea } from "@credigit/web-ui";

import { services } from "@/content/site";

const empty = { firstName: "", lastName: "", email: "", phone: "", service: "", message: "" };

/**
 * Enquiry form. Client-side only for now: nothing is sent anywhere until the CRM / e-mail connector is wired
 * (see README "Content and integrations needed").
 */
export function EnquiryForm() {
  // ?service=<id> (from the services page) preselects the service.
  const requested = useSearchParams().get("service") ?? "";
  const [values, setValues] = useState(() => ({ ...empty, service: services.some((s) => s.id === requested) ? requested : "" }));
  const set = (k: keyof typeof empty) => (v: string) => setValues((x) => ({ ...x, [k]: v }));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    showResult({
      tone: "info",
      title: "Thank you for your enquiry",
      description: "Online enquiries will be delivered to our customer care team once this form is connected. In the meantime, please call or email us directly using the details on this page.",
    });
    setValues(empty);
  };

  return (
    <Form onSubmit={onSubmit} aria-label="Send us a message">
      <Grid columns={{ base: 1, sm: 2 }} gap="medium">
        <Field label="First name" htmlFor="firstName" required>
          <Input id="firstName" autoComplete="given-name" value={values.firstName} onChange={(e) => set("firstName")(e.target.value)} />
        </Field>
        <Field label="Last name" htmlFor="lastName">
          <Input id="lastName" autoComplete="family-name" value={values.lastName} onChange={(e) => set("lastName")(e.target.value)} />
        </Field>
        <Field label="Email" htmlFor="email" required>
          <Input id="email" type="email" autoComplete="email" value={values.email} onChange={(e) => set("email")(e.target.value)} />
        </Field>
        <Field label="Phone number" htmlFor="phone" required>
          <Input id="phone" type="tel" autoComplete="tel" value={values.phone} onChange={(e) => set("phone")(e.target.value)} />
        </Field>
      </Grid>
      <Field label="I'm interested in" htmlFor="service" optional>
        <Select
          id="service"
          value={values.service}
          onChange={(e) => set("service")(e.target.value)}
          placeholder="Select a service"
          options={[...services.map((s) => ({ value: s.id, label: s.title })), { value: "other", label: "Something else" }]}
        />
      </Field>
      <Field label="Your message" htmlFor="message" required>
        <Textarea id="message" rows={5} value={values.message} onChange={(e) => set("message")(e.target.value)} />
      </Field>
      <FormActions>
        <Button type="submit" size="large" iconAfter={<Send className="size-4" />}>
          Send message
        </Button>
      </FormActions>
    </Form>
  );
}
