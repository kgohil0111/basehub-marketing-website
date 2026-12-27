import type { Metadata } from "next";

import { Cta } from "@/components/sections/cta";
import { Process } from "@/components/sections/process";
import { Container, PageHeader } from "@/components/ui/section";
import { services, servicesPage } from "@/content/services";

export const metadata: Metadata = { title: "Services", description: servicesPage.description };

export default function ServicesPage() {
  return (
    <>
      <PageHeader {...servicesPage} />
      <Container className="divide-y">
        {services.map((service) => (
          <section
            key={service.id}
            id={service.id}
            aria-labelledby={`${service.id}-title`}
            className="grid gap-8 py-14 lg:grid-cols-[1fr_1.6fr] lg:gap-16"
          >
            <div>
              <h2
                id={`${service.id}-title`}
                className="text-2xl leading-tight font-semibold tracking-tight"
              >
                {service.name}
              </h2>
              <p className="text-muted-foreground mt-3 leading-7">{service.summary}</p>
              <dl className="mt-6">
                <dt className="text-muted-foreground font-mono text-sm">Typical timeline</dt>
                <dd className="text-primary-text mt-1 font-mono text-lg">{service.timeline}</dd>
              </dl>
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="font-semibold">The problem</h3>
                <p className="text-muted-foreground mt-2 leading-7">{service.problem}</p>
              </div>
              <div>
                <h3 className="font-semibold">What the agent does</h3>
                <ul className="marker:text-primary-text mt-2 list-disc space-y-2 pl-5 leading-7">
                  {service.does.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold">Typical integrations</h3>
                <ul className="mt-3 flex flex-wrap gap-2 font-mono text-sm">
                  {service.integrations.map((name) => (
                    <li key={name} className="bg-muted rounded-md px-3 py-1.5">
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </Container>
      <Process />
      <Cta />
    </>
  );
}
