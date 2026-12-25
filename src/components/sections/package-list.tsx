import { Check } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { packageCta, packages } from "@/content/packages";

export function PackageList({ headingLevel: Heading = "h3" }: { headingLevel?: "h2" | "h3" }) {
  return (
    <ul className="bg-card grid divide-y rounded-xl border lg:grid-cols-3 lg:divide-x lg:divide-y-0">
      {packages.map((item) => (
        <li key={item.id} className="flex flex-col p-6 sm:p-8">
          <Heading className="text-xl font-semibold">{item.name}</Heading>
          <p className="text-primary-text mt-1 text-sm">{item.audience}</p>
          <p className="mt-4 leading-7">{item.summary}</p>
          <ul className="text-muted-foreground mt-5 space-y-3 text-sm leading-6">
            {item.includes.map((line) => (
              <li key={line} className="flex gap-2.5">
                <Check className="text-secondary-text mt-1 size-4 shrink-0" aria-hidden="true" />
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-6 mb-8 text-sm leading-6">
            <span className="font-medium">Good fit when:</span> {lowerFirst(item.goodFit)}
          </p>
          <ButtonLink
            href="/contact"
            variant="outline"
            aria-label={`${packageCta} about the ${item.name} package`}
            className="mt-auto"
          >
            {packageCta}
          </ButtonLink>
        </li>
      ))}
    </ul>
  );
}

const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
