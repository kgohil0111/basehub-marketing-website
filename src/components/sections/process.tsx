import { Section, SectionHeading } from "@/components/ui/section";
import { home } from "@/content/home";
import { processSteps } from "@/content/process";

export function Process() {
  return (
    <Section id="how-it-works" className="border-t">
      <SectionHeading {...home.process} />
      <ol className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {processSteps.map((step, index) => (
          <li key={step.name} className="flex flex-col border-t py-6">
            <h3 className="flex items-baseline gap-3 text-lg font-semibold">
              <span className="text-primary-text text-sm font-normal" aria-hidden="true">
                {index + 1}
              </span>
              {step.name}
            </h3>
            <p className="text-muted-foreground mt-2 leading-7">{step.summary}</p>
            <p className="mt-auto pt-4 text-sm leading-6">
              <span className="text-secondary-text">You get:</span> {step.outcome}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
