import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { HeroChat } from "@/components/chat/hero-chat";
import { Cta } from "@/components/sections/cta";
import { Faq } from "@/components/sections/faq";
import { PackageList } from "@/components/sections/package-list";
import { Process } from "@/components/sections/process";
import { Transcript } from "@/components/sections/transcript";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { home } from "@/content/home";
import { services } from "@/content/services";
import { exampleLabel, useCases } from "@/content/use-cases";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <Services />
      <Process />
      <UseCases />
      <Section className="border-t">
        <SectionHeading {...home.packages} />
        <PackageList />
      </Section>
      <Faq />
      <Cta />
    </>
  );
}

/** Layout adapted from 21st.dev component 47330 by themeocean. */
function Hero() {
  const { eyebrow, title, titleAccent, description, primaryCta, secondaryCta } = home.hero;
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_70%_70%_at_70%_35%,black,transparent)] bg-[size:56px_56px] opacity-70"
      />
      <Container className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
        <div className="animate-rise">
          <p className="text-secondary-text font-mono text-sm">{eyebrow}</p>
          <h1 className="mt-5 text-[2.1rem] leading-[1.12] font-semibold tracking-tight sm:text-5xl sm:leading-[1.08]">
            {title} <span className="text-primary-text">{titleAccent}</span>
          </h1>
          <p className="text-muted-foreground mt-6 max-w-xl text-base leading-7 sm:text-lg">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
            <ButtonLink href={secondaryCta.href} variant="outline">
              {secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
        <HeroChat />
      </Container>
    </section>
  );
}

function Problem() {
  return (
    <Section className="border-t">
      <SectionHeading title={home.problem.title} description={home.problem.description} />
      <ul className="grid gap-8 md:grid-cols-3 md:gap-10">
        {home.problem.items.map((item) => (
          <li key={item.title}>
            <h3 className="text-lg leading-snug font-semibold">{item.title}</h3>
            <p className="text-muted-foreground mt-3 leading-7">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Services() {
  return (
    <Section className="border-t">
      <SectionHeading {...home.services} />
      <ul className="divide-y border-y">
        {services.map((service) => (
          <li key={service.id}>
            <Link
              href={`/services#${service.id}`}
              className="group hover:bg-muted grid gap-x-8 gap-y-1 py-6 transition-colors sm:px-4 md:grid-cols-[1fr_1.4fr_auto_auto] md:items-center"
            >
              <h3 className="text-lg font-semibold">{service.name}</h3>
              <p className="text-muted-foreground leading-7">{service.summary}</p>
              <p className="text-secondary-text font-mono text-sm">{service.timeline}</p>
              <ArrowRight
                className="text-primary-text hidden size-5 transition-transform group-hover:translate-x-1 md:block"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function UseCases() {
  const featured = useCases[0];
  return (
    <Section className="border-t">
      <SectionHeading {...home.useCases} />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ul className="divide-y border-y">
          {useCases.map((useCase) => (
            <li key={useCase.id}>
              <Link
                href={`/use-cases#${useCase.id}`}
                className="group flex items-center justify-between gap-4 py-5"
              >
                <span>
                  <span className="text-muted-foreground block font-mono text-xs">
                    {exampleLabel}
                  </span>
                  <span className="mt-1 block text-lg font-medium">{useCase.name}</span>
                  <span className="text-muted-foreground mt-1 block leading-6">
                    {useCase.business}
                  </span>
                </span>
                <ArrowRight
                  className="text-primary-text size-5 shrink-0 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
        {featured ? (
          <div className="self-center">
            <Transcript lines={featured.transcript} />
          </div>
        ) : null}
      </div>
    </Section>
  );
}
