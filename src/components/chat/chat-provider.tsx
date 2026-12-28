"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { usePathname } from "next/navigation";
import { createContext, use, useCallback, useEffect, useMemo, useRef, useState } from "react";

import { chatCopy } from "@/content/chat";
import {
  type ChatMessage,
  LEAD_TOOL,
  MAX_HISTORY,
  MAX_MESSAGE_LENGTH,
} from "@/lib/chat-config";

const STORAGE_KEY = "northdesk-chat";

type ChatContextValue = {
  messages: ChatMessage[];
  status: "submitted" | "streaming" | "ready" | "error";
  error: string | null;
  leadSent: boolean;
  open: boolean;
  heroVisible: boolean;
  send: (text: string) => void;
  retry: () => void;
  reset: () => void;
  markLeadSent: () => void;
  setOpen: (open: boolean) => void;
  setHeroVisible: (visible: boolean) => void;
};

const ChatContext = createContext<ChatContextValue | null>(null);

export function useSharedChat() {
  const value = use(ChatContext);
  if (!value) throw new Error("useSharedChat needs a ChatProvider");
  return value;
}

// Smaller models sometimes write the name of the form tool as text. Visitors should never see that.
const leakedTool = /\[?\bshow[_ ]lead[_ ]form\b\]?(\([^)]*\))?/gi;

export function messageText(message: ChatMessage) {
  const text = message.parts.map((part) => (part.type === "text" ? part.text : "")).join("");
  return message.role === "assistant" ? text.replace(leakedTool, "").trimEnd() : text;
}

export const asksForLead = (message: ChatMessage) =>
  message.parts.some((part) => part.type === `tool-${LEAD_TOOL}`);

const transport = new DefaultChatTransport<ChatMessage>({
  api: "/api/chat",
  prepareSendMessagesRequest: ({ messages, body }) => ({
    body: {
      path: body?.path,
      messages: messages
        .map((message) => ({
          role: message.role,
          content:
            messageText(message).trim().slice(0, 4000) ||
            (asksForLead(message) ? chatCopy.leadIntro : ""),
        }))
        .filter((message) => message.content)
        .slice(-MAX_HISTORY),
    },
  }),
});

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [leadSent, setLeadSent] = useState(false);
  const [open, setOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  const restored = useRef(false);

  const { messages, sendMessage, regenerate, setMessages, status, error, stop, clearError } =
    useChat<ChatMessage>({ transport });

  // Restore after hydration, so that the server and the first client render match.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null");
      if (Array.isArray(saved?.messages)) {
        setMessages(saved.messages);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLeadSent(saved.leadSent === true);
      }
    } catch {
      // Storage can be blocked or hold old data. The chat then starts empty.
    }
    restored.current = true;
  }, [setMessages]);

  useEffect(() => {
    if (!restored.current || status === "streaming" || status === "submitted") return;
    try {
      if (messages.length) {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ messages, leadSent }));
      }
    } catch {
      // Without storage the conversation still works until the page reloads.
    }
  }, [messages, leadSent, status]);

  const busy = status === "submitted" || status === "streaming";

  const send = useCallback(
    (text: string) => {
      const value = text.trim().slice(0, MAX_MESSAGE_LENGTH);
      if (!value || busy) return;
      clearError();
      void sendMessage({ text: value }, { body: { path: pathname } });
    },
    [busy, clearError, pathname, sendMessage],
  );

  const retry = useCallback(() => {
    clearError();
    void regenerate({ body: { path: pathname } });
  }, [clearError, pathname, regenerate]);

  const reset = useCallback(() => {
    void stop();
    clearError();
    setMessages([]);
    setLeadSent(false);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {}
  }, [clearError, setMessages, stop]);

  const markLeadSent = useCallback(() => setLeadSent(true), []);

  const value = useMemo(
    () => ({
      messages,
      status,
      error: error ? readError(error) : null,
      leadSent,
      open,
      heroVisible,
      send,
      retry,
      reset,
      markLeadSent,
      setOpen,
      setHeroVisible,
    }),
    [messages, status, error, leadSent, open, heroVisible, send, retry, reset, markLeadSent],
  );

  return <ChatContext value={value}>{children}</ChatContext>;
}

/** Our route replies with { error }. Anything else, such as a network error, gets a general text. */
function readError(error: Error) {
  try {
    const body = JSON.parse(error.message);
    if (typeof body.error === "string") return body.error as string;
  } catch {}
  return chatCopy.errorFallback;
}
