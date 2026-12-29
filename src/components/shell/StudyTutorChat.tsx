"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  X,
} from "lucide-react";
import { resolveStudyContext } from "@/lib/study-chat-context";
import s from "./StudyTutorChat.module.css";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

function FormattedReply({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className={s.msgText}>
      {lines.map((line, li) => {
        if (!line.trim()) return <div key={li} className={s.msgSpacer} />;
        const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
        return (
          <p key={li}>
            {parts.map((part, pi) => {
              if (part.startsWith("**") && part.endsWith("**")) {
                return <strong key={pi}>{part.slice(2, -2)}</strong>;
              }
              if (part.startsWith("`") && part.endsWith("`")) {
                return <code key={pi}>{part.slice(1, -1)}</code>;
              }
              return <span key={pi}>{part}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
}

export function StudyTutorChat() {
  const pathname = usePathname() ?? "/";
  const [locMeta, setLocMeta] = useState({ search: "", hash: "" });
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [streaming, setStreaming] = useState(false);
  const [providerLabel, setProviderLabel] = useState<string>("AI Tutor");
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Track query (?lesson=...) and hash (#chapter-5) live as user navigates chapters/worksheets
  useEffect(() => {
    const sync = () => {
      setLocMeta({
        search: window.location.search,
        hash: window.location.hash,
      });
    };
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    const interval = window.setInterval(sync, 1200);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
      window.clearInterval(interval);
    };
  }, [pathname]);

  const contextInfo = useMemo(
    () =>
      resolveStudyContext({
        pathname,
        search: locMeta.search,
        hash: locMeta.hash,
      }),
    [pathname, locMeta.search, locMeta.hash],
  );

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, streaming]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function sendMessage(rawText?: string) {
    const text = (rawText ?? input).trim();
    if (!text || streaming) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
    };
    const botId = `a-${Date.now() + 1}`;
    const nextHistory = [...messages, userMsg];

    setInput("");
    setMessages([...nextHistory, { id: botId, role: "assistant", content: "" }]);
    setStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/study-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: nextHistory.slice(-14).map((m) => ({
            role: m.role,
            content: m.content,
          })),
          context: {
            pathname,
            search: window.location.search,
            hash: window.location.hash,
            pageTitle: document.title,
          },
        }),
      });

      if (!res.ok || !res.body) {
        const errJson = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(errJson?.error || `Tutor API error (${res.status})`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trim();
          if (!payload) continue;
          try {
            const parsed = JSON.parse(payload) as {
              delta?: string;
              provider?: string;
              mode?: string;
            };
            if (parsed.provider) {
              setProviderLabel(
                parsed.mode === "live" ? `${parsed.provider} Live` : "Study Notes Tutor",
              );
            }
            if (parsed.delta) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === botId ? { ...m, content: m.content + parsed.delta } : m,
                ),
              );
            }
          } catch {
            // Ignore malformed chunk
          }
        }
      }
    } catch (err) {
      if ((err as Error)?.name !== "AbortError") {
        const msg = (err as Error)?.message || "Could not reach the AI API right now.";
        setMessages((prev) =>
          prev.map((m) =>
            m.id === botId && !m.content ? { ...m, content: msg } : m,
          ),
        );
      }
    } finally {
      setStreaming(false);
      abortRef.current = null;
    }
  }

  function stopStreaming() {
    abortRef.current?.abort();
    setStreaming(false);
  }

  function clearChat() {
    stopStreaming();
    setMessages([]);
  }

  return (
    <div className={s.root}>
      {open && (
        <section
          className={s.panel}
          role="dialog"
          aria-label="Cryonex AI Study Tutor"
        >
          <header className={s.header}>
            <div className={s.headLeft}>
              <span className={s.headIcon} aria-hidden="true">
                <Sparkles size={16} />
              </span>
              <div className={s.headCopy}>
                <strong>Cryonex AI Tutor</strong>
                <span className={s.contextChip}>
                  {contextInfo.label} · {providerLabel}
                </span>
              </div>
            </div>
            <div className={s.headActions}>
              {messages.length > 0 && (
                <button
                  type="button"
                  className={s.headBtn}
                  onClick={clearChat}
                  aria-label="Clear chat"
                  title="Clear chat"
                >
                  <RotateCcw size={15} aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                className={s.headBtn}
                onClick={() => setOpen(false)}
                aria-label="Close AI Study Tutor"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          </header>

          <div ref={scrollRef} className={s.messages} aria-live="polite">
            {messages.length === 0 ? (
              <div className={s.empty}>
                <p className={s.emptyLead}>
                  Ask me anything about <strong>{contextInfo.label}</strong> — concepts, worksheet questions, or quick exam quizzes.
                </p>
                <div className={s.starters}>
                  {contextInfo.starters.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      className={s.starterBtn}
                      onClick={() => sendMessage(prompt)}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((m) => (
                <div
                  key={m.id}
                  className={s.bubble}
                  data-role={m.role}
                >
                  {m.content ? (
                    <FormattedReply text={m.content} />
                  ) : (
                    <span className={s.typing}>Thinking…</span>
                  )}
                </div>
              ))
            )}
          </div>

          <form
            className={s.composer}
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <textarea
              ref={inputRef}
              rows={1}
              className={s.input}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Ask about this topic or a worksheet Q..."
              aria-label="Ask the AI Study Tutor"
            />
            {streaming ? (
              <button
                type="button"
                className={s.stopBtn}
                onClick={stopStreaming}
                aria-label="Stop generating"
              >
                <Square size={14} aria-hidden="true" />
              </button>
            ) : (
              <button
                type="submit"
                className={s.sendBtn}
                disabled={!input.trim()}
                aria-label="Send question"
              >
                <Send size={15} aria-hidden="true" />
              </button>
            )}
          </form>
        </section>
      )}

      <button
        type="button"
        className={s.fab}
        aria-expanded={open}
        aria-label={open ? "Close AI Study Tutor" : "Open AI Study Tutor"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <X size={22} aria-hidden="true" />
        ) : (
          <MessageCircle size={22} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
