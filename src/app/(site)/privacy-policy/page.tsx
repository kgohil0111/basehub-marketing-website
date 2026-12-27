import type { Metadata } from "next";

import { Container, PageHeader } from "@/components/ui/section";
import { privacyPage } from "@/content/privacy";

export const metadata: Metadata = { title: "Privacy policy", description: privacyPage.description };

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title={privacyPage.title} description={privacyPage.description} />
      <Container className="py-14 sm:py-20">
        <div className="max-w-2xl space-y-10">
          {privacyPage.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold">{section.title}</h2>
              {section.text.map((text) => (
                <p key={text} className="text-muted-foreground mt-3 leading-7">
                  {text}
                </p>
              ))}
            </section>
          ))}
          <p className="text-muted-foreground text-sm">Last updated: {privacyPage.updated}</p>
        </div>
      </Container>
    </>
  );
}
