import type { Metadata } from "next";
import Link from "next/link";

import { LeadForm } from "@/components/lead-form";
import { Container, PageHeader } from "@/components/ui/section";
import { contactPage } from "@/content/contact";

export const metadata: Metadata = { title: "Contact", description: contactPage.description };

export default function ContactPage() {
  return (
    <>
      <PageHeader title={contactPage.title} description={contactPage.description} />
      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <LeadForm source="contact_form" />
        <aside>
          <h2 className="text-lg font-semibold">{contactPage.nextTitle}</h2>
          <ul className="text-muted-foreground marker:text-primary-text mt-4 list-disc space-y-2 pl-5 leading-7">
            {contactPage.next.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="mt-8">
            <Link href="/ask-ai" className="text-primary-text underline underline-offset-4">
              {contactPage.agentPrompt}
            </Link>
          </p>
        </aside>
      </Container>
    </>
  );
}
