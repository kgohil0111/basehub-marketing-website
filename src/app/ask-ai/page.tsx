import type { Metadata } from "next";

import { ChatPanel } from "@/components/chat/chat-panel";
import { askPage } from "@/content/chat";

export const metadata: Metadata = { title: askPage.title, description: askPage.description };

export default function AskPage() {
  return (
    <main id="main" tabIndex={-1} className="h-[calc(100dvh-var(--header-height))] outline-none">
      <ChatPanel fullPage headingLevel="h1" className="h-full" />
    </main>
  );
}
