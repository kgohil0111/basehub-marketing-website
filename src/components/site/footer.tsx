import Link from "next/link";

import { Container } from "@/components/ui/section";
import { footerNav, site } from "@/content/site";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="border-t">
      <Container className="grid gap-10 pt-12 pb-24 md:grid-cols-[1fr_auto]">
        <div className="max-w-md">
          <Link href="/" aria-label={`${site.name}, home`} className="inline-block rounded-lg">
            <Logo />
          </Link>
          <p className="text-muted-foreground mt-5 text-sm leading-6">
            <strong className="text-primary-text font-mono font-medium">
              {site.conceptLabel}.
            </strong>{" "}
            {site.conceptNote}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 font-mono text-sm">
            {footerNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground flex min-h-10 items-center transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
