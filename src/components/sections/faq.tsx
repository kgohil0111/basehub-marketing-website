import { Plus } from "lucide-react";

import { Container } from "@/components/ui/section";
import { faqs } from "@/content/faqs";
import { home } from "@/content/home";

export function Faq() {
  return (
    <section id="faq" className="border-t py-16 sm:py-24">
      <Container className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
          {home.faq.title}
        </h2>
        <div className="divide-y border-y">
          {faqs.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus
                  className="text-primary-text size-5 shrink-0 transition-transform group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="text-muted-foreground max-w-2xl pb-6 leading-7">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
