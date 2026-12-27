import Link from "next/link";
import ReactMarkdown from "react-markdown";

import { footerNav } from "@/content/site";

const pages = new Set(["/", ...footerNav.map((link) => link.href)]);

/** Turns model output into elements. Only links to this site's own pages stay clickable. */
export function ChatMarkdown({ text, onNavigate }: { text: string; onNavigate?: () => void }) {
  return (
    <ReactMarkdown
      allowedElements={["p", "a", "strong", "em", "ul", "ol", "li", "br"]}
      unwrapDisallowed
      components={{
        p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
        ul: ({ children }) => (
          <ul className="mb-2 list-disc space-y-1 pl-5 last:mb-0">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="mb-2 list-decimal space-y-1 pl-5 last:mb-0">{children}</ol>
        ),
        a: ({ href, children }) =>
          href && pages.has(href.split("#")[0] || "/") ? (
            <Link
              href={href}
              onClick={onNavigate}
              className="text-primary-text font-medium underline underline-offset-4"
            >
              {children}
            </Link>
          ) : (
            <span>{children}</span>
          ),
      }}
    >
      {text}
    </ReactMarkdown>
  );
}
