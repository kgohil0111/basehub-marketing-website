"use client";

import { MessageSquareText } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";

import { chatCopy } from "@/content/chat";
import { ChatPanel } from "./chat-panel";
import { useSharedChat } from "./chat-provider";

const MOBILE = "(max-width: 639px)";

export function ChatLauncher() {
  const { open, setOpen, heroVisible } = useSharedChat();
  const pathname = usePathname();
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  const close = useCallback(() => setOpen(false), [setOpen]);

  useEffect(() => {
    if (!open) {
      if (wasOpen.current) button.current?.focus();
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;
    panel.current?.querySelector<HTMLElement>("[data-chat-input]")?.focus();

    // On phones the panel covers the page, so keep scrolling and focus inside it.
    const media = window.matchMedia(MOBILE);
    const lock = () => {
      document.documentElement.style.overflow = media.matches ? "hidden" : "";
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") return close();
      if (event.key !== "Tab" || !media.matches || !panel.current) return;
      const items = [
        ...panel.current.querySelectorAll<HTMLElement>(
          "a[href], button:not(:disabled), input:not([tabindex='-1']), select, textarea, [tabindex='0']",
        ),
      ];
      const first = items[0];
      const final = items.at(-1);
      const inside = panel.current.contains(document.activeElement);
      if (
        event.shiftKey
          ? document.activeElement === first || !inside
          : document.activeElement === final || !inside
      ) {
        event.preventDefault();
        (event.shiftKey ? final : first)?.focus();
      }
    };
    lock();
    media.addEventListener("change", lock);
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      media.removeEventListener("change", lock);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  if (pathname === "/ask-ai") return null;

  return (
    <>
      {open ? (
        <div
          ref={panel}
          role="dialog"
          aria-label={chatCopy.name}
          className="animate-rise fixed inset-0 z-50 h-dvh sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[min(40rem,calc(100dvh-3rem))] sm:w-[26rem]"
        >
          <ChatPanel
            expandable
            onClose={close}
            className="bg-card h-full sm:rounded-xl sm:border sm:shadow-2xl sm:shadow-black/20 dark:sm:shadow-black/70"
          />
        </div>
      ) : (
        <button
          ref={button}
          type="button"
          hidden={heroVisible}
          onClick={() => setOpen(true)}
          className="bg-primary text-primary-foreground fixed right-4 bottom-4 z-40 inline-flex min-h-12 items-center gap-2 rounded-xl px-4 font-mono text-sm font-medium shadow-lg shadow-black/25 transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6 [&[hidden]]:hidden"
        >
          <MessageSquareText className="size-5" aria-hidden="true" />
          {chatCopy.launcher}
        </button>
      )}
    </>
  );
}
