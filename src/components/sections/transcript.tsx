import clsx from "clsx";

import type { TranscriptLine } from "@/content/types";
import { exampleLabel } from "@/content/use-cases";

export function Transcript({ lines }: { lines: TranscriptLine[] }) {
  return (
    <figure className="bg-card rounded-xl border p-5">
      <figcaption className="text-muted-foreground font-mono text-xs">{exampleLabel}</figcaption>
      <div className="mt-4 flex flex-col gap-4 text-sm leading-6">
        {lines.map((line, index) => (
          <p
            key={index}
            className={clsx(
              "max-w-[88%]",
              line.from === "visitor" &&
                "bg-accent text-accent-foreground self-end rounded-xl rounded-br-sm px-3.5 py-2",
            )}
          >
            <span className="sr-only">{line.from === "visitor" ? "Visitor: " : "Agent: "}</span>
            {line.text}
          </p>
        ))}
      </div>
    </figure>
  );
}
