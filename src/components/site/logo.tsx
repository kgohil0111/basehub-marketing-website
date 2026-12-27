import { site } from "@/content/site";

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5 font-mono text-[15px] font-semibold tracking-tight">
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
        <rect width="32" height="32" rx="7" className="fill-primary" />
        <path d="M16 6l6 10h-4v4h-4v-4h-4z" className="fill-primary-foreground" />
        <path d="M7 23h18v3H7z" className="fill-primary-foreground" />
      </svg>
      {site.name}
    </span>
  );
}
