"use client";

import { useEffect, useRef } from "react";

import { ChatPanel } from "./chat-panel";
import { useSharedChat } from "./chat-provider";

export function HeroChat() {
  const { setHeroVisible } = useSharedChat();
  const box = useRef<HTMLDivElement>(null);

  // The floating button stays hidden while this chat is on screen.
  useEffect(() => {
    if (!box.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry?.isIntersecting ?? false),
      { threshold: 0.25 },
    );
    observer.observe(box.current);
    return () => {
      observer.disconnect();
      setHeroVisible(false);
    };
  }, [setHeroVisible]);

  return (
    <div ref={box}>
      <ChatPanel
        expandable
        pipeline
        className="bg-card h-[36rem] rounded-xl border shadow-2xl shadow-black/10 lg:h-[39rem] dark:shadow-black/60"
      />
    </div>
  );
}
