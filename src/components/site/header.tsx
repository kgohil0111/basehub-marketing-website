"use client";

import clsx from "clsx";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { mainNav, site } from "@/content/site";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const links = (className: string) =>
    mainNav.map((link) => (
      <li key={link.href}>
        <Link
          href={link.href}
          onClick={close}
          aria-current={pathname === link.href ? "page" : undefined}
          className={clsx(
            "hover:text-foreground flex min-h-11 items-center rounded-lg transition-colors",
            pathname === link.href ? "text-primary-text" : "text-muted-foreground",
            className,
          )}
        >
          {link.label}
        </Link>
      </li>
    ));

  return (
    <header className="bg-background sticky top-0 z-30 border-b">
      <Container className="flex h-(--header-height) items-center gap-2">
        <Link
          href="/"
          onClick={close}
          aria-label={`${site.name}, home`}
          className="flex shrink-0 rounded-lg"
        >
          <Logo />
        </Link>
        <nav aria-label="Main" className="ml-auto hidden md:block">
          <ul className="flex font-mono text-sm">{links("px-3")}</ul>
        </nav>
        <div className="ml-auto flex items-center gap-1 md:ml-2">
          <ThemeToggle />
          <div className="hidden sm:block">
            <ButtonLink href={site.primaryCta.href}>{site.primaryCta.label}</ButtonLink>
          </div>
          <button
            ref={toggle}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="grid size-11 place-items-center rounded-lg md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="bg-background absolute inset-x-0 top-full border-y md:hidden"
      >
        <Container className="py-4">
          <ul className="font-mono">{links("text-base")}</ul>
          <ButtonLink href={site.primaryCta.href} onClick={close} className="mt-3 w-full">
            {site.primaryCta.label}
          </ButtonLink>
        </Container>
      </nav>
    </header>
  );
}
