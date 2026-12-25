"use client";

import clsx from "clsx";
import { BookOpenText, MessageSquareText, Reply, UserRoundCheck } from "lucide-react";
import { Fragment } from "react";

import { asksForLead, useSharedChat } from "./chat-provider";

const steps = [
  { label: "Question", icon: MessageSquareText },
  { label: "Site content", icon: BookOpenText },
  { label: "Answer", icon: Reply },
  { label: "Follow up", icon: UserRoundCheck },
];

type StepState = "pending" | "active" | "done";

/**
 * Pipeline nodes adapted from 21st.dev component 47330 by themeocean.
 * Here the steps follow the real state of the chat instead of a simulation.
 */
export function ChatPipeline() {
  const { messages, status, leadSent } = useSharedChat();
  const last = messages.at(-1);

  let active = -1;
  let done = 0;
  if (status === "submitted") [active, done] = [1, 1];
  else if (status === "streaming") [active, done] = [2, 2];
  else if (status === "ready" && last?.role === "assistant") done = 3;
  if (status === "ready" && last && asksForLead(last) && !leadSent) active = 3;
  if (leadSent && status === "ready") done = 4;

  const stateOf = (index: number): StepState =>
    index < done ? "done" : index === active ? "active" : "pending";

  return (
    <div aria-hidden="true" className="flex items-start border-b px-3 py-3 sm:px-4">
      {steps.map(({ label, icon: Icon }, index) => {
        const state = stateOf(index);
        return (
          <Fragment key={label}>
            {index > 0 ? (
              <svg
                className="mt-3.5 h-1 min-w-2 flex-1"
                viewBox="0 0 100 4"
                preserveAspectRatio="none"
              >
                <line
                  x1="0"
                  y1="2"
                  x2="100"
                  y2="2"
                  strokeWidth="2"
                  strokeDasharray={state === "done" ? undefined : "4 4"}
                  vectorEffect="non-scaling-stroke"
                  className={clsx(
                    state === "pending" ? "stroke-accent" : "stroke-primary",
                    state === "active" && "animate-flow",
                  )}
                />
              </svg>
            ) : null}
            <div className="flex w-16 shrink-0 flex-col items-center gap-1.5 sm:w-20">
              <span
                className={clsx(
                  "grid size-8 place-items-center rounded-lg border transition-colors duration-300",
                  state === "pending" && "bg-muted text-muted-foreground",
                  state === "active" && "border-primary bg-primary text-primary-foreground",
                  state === "done" && "border-primary text-primary-text",
                )}
              >
                <Icon className="size-4" />
              </span>
              <span className="text-muted-foreground font-mono text-[11px] leading-4 whitespace-nowrap">
                {label}
              </span>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
