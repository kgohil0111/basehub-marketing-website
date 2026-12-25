import type { Metadata } from "next";
import Link from "next/link";

import { Cta } from "@/components/sections/cta";
import { Transcript } from "@/components/sections/transcript";
import { Container, PageHeader } from "@/components/ui/section";
import { services } from "@/content/services";
import { useCases, useCasesPage } from "@/content/use-cases";

export const metadata: Metadata = { title: "Use cases", description: useCasesPage.description };

export default function UseCasesPage() {
  return (
    <>
      <PageHeader {...useCasesPage} />
      <Container className="divide-y">
        {useCases.map((useCase) => (
          <section
            key={useCase.id}
            id={useCase.id}
            aria-labelledby={`${useCase.id}-title`}
            className="grid items-start gap-10 py-14 lg:grid-cols-2 lg:gap-16"
          >
            <div>
              <h2
                id={`${useCase.id}-title`}
                className="text-2xl leading-tight font-semibold tracking-tight"
              >
                {useCase.name}
              </h2>
              <p className="text-secondary-text mt-2">{useCase.business}</p>
              <p className="text-muted-foreground mt-5 leading-7">{useCase.situation}</p>
              <h3 className="mt-6 font-semibold">What the agent would do</h3>
              <ul className="marker:text-primary-text mt-2 list-disc space-y-2 pl-5 leading-7">
                {useCase.agent.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="mt-6 leading-7">
                <span className="font-semibold">When a person steps in:</span> {useCase.handoff}
              </p>
              <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 font-mono text-sm">
                {services
                  .filter((service) => useCase.serviceIds.includes(service.id))
                  .map((service) => (
                    <Link
                      key={service.id}
                      href={`/services#${service.id}`}
                      className="text-primary-text inline-flex min-h-8 items-center underline underline-offset-4"
                    >
                      {service.name}
                    </Link>
                  ))}
              </p>
            </div>
            <Transcript lines={useCase.transcript} />
          </section>
        ))}
      </Container>
      <Cta />
    </>
  );
}
