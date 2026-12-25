import { Footer } from "@/components/site/footer";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";

export default function NotFound() {
  return (
    <>
      <main id="main">
        <Section className="min-h-[60vh]">
          <SectionHeading
            title="We can't find that page"
            description="The address may have changed, or the page was removed."
          />
          <ButtonLink href="/">Go to the home page</ButtonLink>
        </Section>
      </main>
      <Footer />
    </>
  );
}
