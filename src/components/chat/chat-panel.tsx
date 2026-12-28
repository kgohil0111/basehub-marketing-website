"use client";

import clsx from "clsx";
import { ArrowUp, Bot, Maximize2, RotateCcw, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { LeadForm } from "@/components/lead-form";
import { chatCopy, suggestedQuestions } from "@/content/chat";
import { leadForm } from "@/content/contact";
import { type ChatSource, MAX_MESSAGE_LENGTH } from "@/lib/chat-config";
import { ChatMarkdown } from "./chat-markdown";
import { ChatPipeline } from "./chat-pipeline";
import { asksForLead, messageText, useSharedChat } from "./chat-provider";

type Props = {
  className?: string;
  /** Shows the link to the full-screen page. */
  expandable?: boolean;
  /** Shows the row with the live steps of the agent. */
  pipeline?: boolean;
  headingLevel?: "h1" | "h2";
  /** Lines the title up with the messages on the full-screen page. */
  fullPage?: boolean;
  onClose?: () => void;
};

export function ChatPanel({
  className,
  expandable,
  pipeline,
  headingLevel: Heading = "h2",
  fullPage,
  onClose,
}: Props) {
  const { messages, status, error, leadSent, send, retry, reset, markLeadSent } = useSharedChat();
  const pathname = usePathname();
  const [input, setInput] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const fieldId = useId();

  const busy = status === "submitted" || status === "streaming";
  const last = messages.at(-1);
  const waiting =
    busy && (last?.role !== "assistant" || (!messageText(last) && !asksForLead(last)));
  const leadMessageId = messages.findLast(asksForLead)?.id;
  const questions = suggestedQuestions(pathname);

  // Follow the reply inside the panel only. The page itself never scrolls.
  useEffect(() => {
    const box = scroller.current;
    if (box && messages.length) box.scrollTop = box.scrollHeight;
  }, [messages, waiting, error]);

  const submit = () => {
    if (!input.trim() || busy) return;
    send(input);
    setInput("");
  };

  return (
    <div className={clsx("text-card-foreground flex min-h-0 flex-col overflow-hidden", className)}>
      <div
        className={clsx(
          "flex items-center gap-3 border-b px-4 py-3",
          fullPage && "sm:px-[max(1rem,calc(50%-21rem))]",
        )}
      >
        <span className="bg-primary text-primary-foreground grid size-9 shrink-0 place-items-center rounded-lg">
          <Bot className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <Heading className="truncate text-sm font-semibold">{chatCopy.name}</Heading>
          <p className="text-muted-foreground truncate text-xs">{chatCopy.subtitle}</p>
        </div>
        <div className="flex items-center">
          {messages.length > 0 ? (
            <IconButton
              label="Reset the conversation"
              onClick={() => {
                reset();
                field.current?.focus();
              }}
            >
              <RotateCcw className="size-4" aria-hidden="true" />
            </IconButton>
          ) : null}
          {expandable ? (
            <Link
              href="/ask-ai"
              aria-label="Open the chat full screen"
              title="Open full screen"
              onClick={onClose}
              className={iconButton}
            >
              <Maximize2 className="size-4" aria-hidden="true" />
            </Link>
          ) : null}
          {onClose ? (
            <IconButton label="Close the chat" onClick={onClose}>
              <X className="size-5" aria-hidden="true" />
            </IconButton>
          ) : null}
        </div>
      </div>

      {pipeline ? <ChatPipeline /> : null}

      <div
        ref={scroller}
        role="log"
        aria-label="Conversation"
        aria-busy={busy}
        tabIndex={0}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 -outline-offset-2"
      >
        <div className="mx-auto flex max-w-2xl flex-col gap-5">
          <AgentMessage>{chatCopy.greeting}</AgentMessage>

          {messages.map((message) =>
            message.role === "user" ? (
              <p
                key={message.id}
                className="bg-primary text-primary-foreground max-w-[85%] self-end rounded-xl rounded-br-sm px-3.5 py-2 text-sm leading-6 [overflow-wrap:anywhere] whitespace-pre-wrap"
              >
                <span className="sr-only">You: </span>
                {messageText(message)}
              </p>
            ) : (
              <div key={message.id} className="flex flex-col gap-4">
                {messageText(message) ? (
                  <AgentMessage>
                    <ChatMarkdown text={messageText(message)} onNavigate={onClose} />
                  </AgentMessage>
                ) : asksForLead(message) ? (
                  <AgentMessage>{chatCopy.leadIntro}</AgentMessage>
                ) : null}
                {message.metadata?.sources?.length &&
                messageText(message) &&
                !asksForLead(message) &&
                !(busy && message === last) ? (
                  <Sources sources={message.metadata.sources} onNavigate={onClose} />
                ) : null}
                {message.id === leadMessageId ? (
                  leadSent ? (
                    <div
                      role="status"
                      className="border-secondary rounded-lg border p-4 text-sm leading-6"
                    >
                      <p className="font-medium">{leadForm.successTitle}</p>
                      <p className="text-muted-foreground mt-1">{leadForm.success}</p>
                    </div>
                  ) : (
                    <div className="bg-background rounded-lg border p-4">
                      <LeadForm source="chat_agent" compact onSuccess={markLeadSent} />
                    </div>
                  )
                ) : null}
              </div>
            ),
          )}

          {waiting ? (
            <div role="status" className="flex h-6 items-center gap-1.5">
              <span className="sr-only">The agent is typing</span>
              {[0, 0.15, 0.3].map((delay) => (
                <span
                  key={delay}
                  style={{ animationDelay: `${delay}s` }}
                  className="animate-typing bg-primary size-1.5 rounded-full"
                />
              ))}
            </div>
          ) : null}

          {error ? (
            <div
              role="alert"
              className="border-destructive rounded-lg border p-3 text-sm leading-6"
            >
              <p>{error}</p>
              <div className="mt-2 flex gap-4 font-mono text-xs">
                <button
                  type="button"
                  onClick={retry}
                  className="min-h-8 underline underline-offset-4"
                >
                  Try again
                </button>
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="inline-flex min-h-8 items-center underline underline-offset-4"
                >
                  Contact form
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="border-t px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto max-w-2xl">
          {!busy && !input ? (
            <ul aria-label="Suggested questions" className="mb-3 flex flex-wrap gap-2">
              {(messages.length ? questions.slice(0, 2) : questions).map((question) => (
                <li key={question}>
                  <button
                    type="button"
                    onClick={() => send(question)}
                    className="hover:border-primary hover:bg-accent min-h-9 rounded-lg border px-3 py-1.5 text-left text-[13px] leading-5 transition-colors"
                  >
                    {question}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              submit();
            }}
            className="border-input bg-background focus-within:border-ring focus-within:ring-ring flex items-end gap-2 rounded-xl border p-1.5 focus-within:ring-1"
          >
            <label htmlFor={fieldId} className="sr-only">
              Your question
            </label>
            <textarea
              ref={field}
              id={fieldId}
              data-chat-input
              rows={1}
              value={input}
              maxLength={MAX_MESSAGE_LENGTH}
              placeholder={chatCopy.placeholder}
              enterKeyHint="send"
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                  event.preventDefault();
                  submit();
                }
              }}
              className="placeholder:text-muted-foreground field-sizing-content max-h-32 min-h-9 min-w-0 flex-1 resize-none bg-transparent px-2.5 py-1.5 text-base leading-6 outline-none placeholder:truncate sm:text-sm"
            />
            <button
              type="submit"
              aria-label="Send"
              disabled={busy || !input.trim()}
              className="bg-primary text-primary-foreground grid size-9 shrink-0 place-items-center rounded-lg transition-opacity disabled:opacity-40"
            >
              <ArrowUp className="size-4" aria-hidden="true" />
            </button>
          </form>
          <p className="text-muted-foreground mt-2 text-xs leading-5">
            {input.length > MAX_MESSAGE_LENGTH - 100
              ? `${input.length} of ${MAX_MESSAGE_LENGTH} characters`
              : chatCopy.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}

function AgentMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-[92%] text-sm leading-6 [overflow-wrap:anywhere]">
      <span className="sr-only">Agent: </span>
      {children}
    </div>
  );
}

/** The pages the retrieval step found for this answer. */
function Sources({ sources, onNavigate }: { sources: ChatSource[]; onNavigate?: () => void }) {
  return (
    <div className="text-muted-foreground -mt-2 flex flex-wrap items-center gap-x-3 font-mono text-xs">
      <span>Sources</span>
      <ul className="contents">
        {sources.map((source) => (
          <li key={source.url}>
            <Link
              href={source.url}
              onClick={onNavigate}
              className="hover:text-foreground inline-flex min-h-8 items-center underline underline-offset-4 transition-colors"
            >
              {source.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const iconButton =
  "grid size-10 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground";

function IconButton({ label, ...props }: React.ComponentProps<"button"> & { label: string }) {
  return (
    <button type="button" aria-label={label} title={label} className={iconButton} {...props} />
  );
}
