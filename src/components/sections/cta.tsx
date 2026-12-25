import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { home } from "@/content/home";

export function Cta() {
  const { title, description, primaryCta, secondaryCta } = home.cta;
  return (
    <section className="bg-muted border-t">
      <Container className="grid items-end gap-8 py-16 sm:py-20 lg:grid-cols-[1fr_auto]">
        <div className="max-w-2xl">
          <h2 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
            {title}
          </h2>
          <p className="text-muted-foreground mt-3 text-base leading-7 sm:text-lg">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
          <ButtonLink href={secondaryCta.href} variant="outline">
            {secondaryCta.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
