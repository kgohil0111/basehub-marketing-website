import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button";
import { Container, PageHeader, Section, SectionHeading } from "@/components/ui/section";
import { projectInfoPage as page } from "@/content/project-info";

export const metadata: Metadata = { title: "Project info", description: page.description };

export default function ProjectInfoPage() {
  return (
    <>
      <PageHeader title={page.title} description={page.description} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <h2 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
              {page.overviewTitle}
            </h2>
            <div className="mt-6 max-w-2xl space-y-5 text-lg leading-8">
              {page.overview.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
          <dl className="divide-y self-start border-y">
            {page.facts.map((fact) => (
              <div key={fact.label} className="py-4">
                <dt className="text-muted-foreground font-mono text-sm">{fact.label}</dt>
                <dd className="mt-1 leading-7">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
      <Section className="border-t">
        <SectionHeading title={page.featuresTitle} />
        <ItemGrid items={page.features} />
      </Section>
      <Section className="border-t">
        <SectionHeading title={page.flowTitle} description={page.flowDescription} />
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {page.flow.map((step, index) => (
            <li key={step.title} className="border-t pt-5">
              <span aria-hidden="true" className="text-primary-text font-mono text-sm">
                {index + 1}
              </span>
              <h3 className="mt-2 font-mono text-lg font-semibold">{step.title}</h3>
              <p className="text-muted-foreground mt-2 leading-7">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section className="border-t">
        <SectionHeading title={page.decisionsTitle} />
        <ItemGrid items={page.decisions} />
      </Section>
      <Section className="border-t">
        <SectionHeading title={page.stackTitle} />
        <dl className="divide-y border-y">
          {page.stack.map((group) => (
            <div
              key={group.area}
              className="grid gap-3 py-5 sm:grid-cols-[10rem_1fr] sm:items-center"
            >
              <dt className="font-semibold">{group.area}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2 font-mono text-sm">
                  {group.tools.map((tool) => (
                    <li key={tool} className="bg-muted rounded-md px-3 py-1.5">
                      {tool}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section className="border-t">
        <SectionHeading title={page.limitsTitle} />
        <ul className="marker:text-primary-text text-muted-foreground max-w-2xl list-disc space-y-3 pl-5 leading-7">
          {page.limits.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </Section>
      <section className="bg-muted border-t">
        <Container className="grid items-end gap-8 py-16 sm:py-20 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <h2 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
              {page.tryTitle}
            </h2>
            <p className="text-muted-foreground mt-3 text-base leading-7 sm:text-lg">
              {page.tryText}
            </p>
          </div>
          <div>
            <ButtonLink href="/ask-ai">Ask the agent</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}

function ItemGrid({ items }: { items: { title: string; text: string }[] }) {
  return (
    <dl className="grid gap-x-16 gap-y-10 md:grid-cols-2">
      {items.map((item) => (
        <div key={item.title}>
          <dt className="font-mono text-lg font-semibold">{item.title}</dt>
          <dd className="text-muted-foreground mt-2 leading-7">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
