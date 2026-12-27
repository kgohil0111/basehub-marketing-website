import type { Metadata } from "next";

import { Cta } from "@/components/sections/cta";
import { Faq } from "@/components/sections/faq";
import { PackageList } from "@/components/sections/package-list";
import { PageHeader, Section } from "@/components/ui/section";
import { packagesPage, pricingNote } from "@/content/packages";

export const metadata: Metadata = { title: "Packages", description: packagesPage.description };

export default function PackagesPage() {
  return (
    <>
      <PageHeader {...packagesPage} />
      <Section>
        <PackageList headingLevel="h2" />
        <p className="text-muted-foreground mt-8 max-w-2xl leading-7">{pricingNote}</p>
      </Section>
      <Faq />
      <Cta />
    </>
  );
}
