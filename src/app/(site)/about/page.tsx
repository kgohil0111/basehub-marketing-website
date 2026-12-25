import type { Metadata } from "next";

import { Cta } from "@/components/sections/cta";
import { PageHeader, Section, SectionHeading } from "@/components/ui/section";
import { aboutPage } from "@/content/about";

export const metadata: Metadata = { title: "About", description: aboutPage.description };

export default function AboutPage() {
  const { title, description, body, principlesTitle, principles, concept } = aboutPage;
  return (
    <>
      <PageHeader title={title} description={description} />
      <Section>
        <div className="max-w-2xl space-y-5 text-lg leading-8">
          {body.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </Section>
      <Section className="border-t">
        <SectionHeading title={principlesTitle} />
        <dl className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          {principles.map((item) => (
            <div key={item.title}>
              <dt className="font-mono text-lg font-semibold">{item.title}</dt>
              <dd className="text-muted-foreground mt-2 leading-7">{item.text}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section id="concept" className="border-t">
        <SectionHeading title={concept.title} />
        <div className="text-muted-foreground max-w-2xl space-y-4 leading-7">
          {concept.text.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </Section>
      <Cta />
    </>
  );
}
