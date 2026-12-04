"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Briefcase, Clock, FileText, Gauge, RotateCcw, Send, X } from "lucide-react";
import { cn } from "@/lib/utils";
import RobotBot from "./RobotBot";

const SUGGESTIONS = [
  { icon: Briefcase, label: "Our services", q: "What services does GCCI offer?" },
  { icon: Clock, label: "Company history", q: "Tell me about GCCI’s history" },
  { icon: Gauge, label: "TPM Software", q: "What is TPM Software?" },
  { icon: FileText, label: "Get a quote", q: "How can I get a quote?" },
];

function inline(text) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((p, i) => {
    if (/^\*\*[^*]+\*\*$/.test(p)) return <strong key={i}>{p.slice(2, -2)}</strong>;
    const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) {
      const [, label, href] = m;
      const cls = "font-medium text-blue-600 underline underline-offset-2 dark:text-blue-400";
      return href.startsWith("/")
        ? <Link key={i} href={href} className={cls}>{label}</Link>
        : <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{label}</a>;
    }
    return p;
  });
}

function Markdown({ text }) {
  const blocks = [];
  let list = null;
  text.split("\n").forEach((line) => {
    const t = line.trim().replace(/^#+\s*/, "");
    const li = t.match(/^([-*•]|\d+\.)\s+(.*)/);
    if (li) {
      if (!list) { list = { ordered: /^\d/.test(li[1]), items: [] }; blocks.push(list); }
      list.items.push(li[2]);
    } else {
      list = null;
      if (t) blocks.push({ p: t });
    }
  });
  return (
    <div className="space-y-2">
      {blocks.map((b, i) =>
        b.items ? (
          b.ordered
            ? <ol key={i} className="ml-5 list-decimal space-y-1">{b.items.map((x, j) => <li key={j}>{inline(x)}</li>)}</ol>
            : <ul key={i} className="ml-5 list-disc space-y-1">{b.items.map((x, j) => <li key={j}>{inline(x)}</li>)}</ul>
        ) : <p key={i}>{inline(b.p)}</p>
      )}
    </div>
  );
}

function Bubble({ role, children }) {
  const user = role === "user";
  return (
    <div className={cn("flex items-end gap-2 animate-in fade-in-0 slide-in-from-bottom-2 duration-300", user && "justify-end")}>
      {!user && <RobotBot className="mb-0.5 size-9 shrink-0" wave={false} float={false} />}
      <div className={cn("max-w-[82%] rounded-2xl px-3.5 py-2.5 leading-relaxed",
        user ? "rounded-br-sm bg-gradient-to-br from-blue-600 to-blue-500 text-white shadow-md"
             : "rounded-bl-sm border bg-card text-card-foreground shadow-sm")}>
        {children}
      </div>
    </div>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const show = setTimeout(() => setHint(true), 2500);
    const hide = setTimeout(() => setHint(false), 14000);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, []);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = async (text) => {
    const content = (text ?? input).trim();
    if (!content || loading) return;
    const next = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    if (inputRef.current) inputRef.current.style.height = "auto";
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m) => !m.isError) }),
        signal: AbortSignal.timeout(50_000),
      });
      const data = await res.json();
      setMessages((m) => [...m, data.reply
        ? { role: "assistant", content: data.reply }
        : { role: "assistant", content: data.error || "Sorry, something went wrong.", isError: true }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "I couldn’t connect right now. Please try again.", isError: true }]);
    } finally {
      setLoading(false);
    }
  };

  const openChat = () => { setOpen(true); setHint(false); };

  return (
    <>
      {/* ---------- Panel ---------- */}
      {open && (
        <div role="dialog" aria-label="GCCI chat assistant"
          className="fixed bottom-4 right-4 z-[60] flex h-[min(660px,calc(100dvh-2rem))] w-[min(410px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border bg-background shadow-2xl ring-1 ring-black/5 animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-6 duration-300 sm:right-6">

          {/* Header */}
          <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <RobotBot className="size-14 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-base font-semibold leading-tight">GCCI Assistant</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/85">
                  <span className="size-2 rounded-full bg-emerald-400" /> Online · Replies instantly
                </p>
              </div>
              {messages.length > 0 && (
                <button type="button" aria-label="Clear chat" title="Clear chat" onClick={() => setMessages([])}
                  className="rounded-lg p-2 text-white/80 transition-colors hover:bg-white/15 hover:text-white"><RotateCcw className="size-4" /></button>
              )}
              <button type="button" aria-label="Close chat" onClick={() => setOpen(false)}
                className="rounded-lg p-2 text-white/80 transition-colors hover:bg-white/15 hover:text-white"><X className="size-5" /></button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-gradient-to-b from-muted/50 to-background p-4 text-sm">
            {messages.length === 0 && (
              <div className="flex flex-col items-center px-1 pt-2 text-center animate-in fade-in-0 duration-500">
                <RobotBot className="size-28 drop-shadow-[0_8px_14px_rgba(37,99,235,0.35)]" />
                <h3 className="mt-4 text-lg font-bold">Hi, I’m the GCCI Bot!</h3>
                <p className="mt-1 max-w-xs text-sm text-muted-foreground">
                  Ask me about our services, history, partners or how we can help your organization.
                </p>
                <div className="mt-5 grid w-full grid-cols-2 gap-2.5">
                  {SUGGESTIONS.map(({ icon: Icon, label, q }) => (
                    <button key={label} type="button" onClick={() => send(q)}
                      className="group flex flex-col items-start gap-2 rounded-xl border bg-card p-3 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-500 hover:shadow-md">
                      <span className="flex size-8 items-center justify-center rounded-lg bg-blue-600/10 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:text-blue-400">
                        <Icon className="size-4" />
                      </span>
                      <span className="text-xs font-semibold">{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m, i) => (
              <Bubble key={i} role={m.role}>
                {m.role === "assistant" ? <Markdown text={m.content} /> : <p className="whitespace-pre-wrap">{m.content}</p>}
              </Bubble>
            ))}

            {loading && (
              <Bubble role="assistant">
                <div className="flex items-center gap-1 py-1" aria-label="Typing">
                  {[0, 150, 300].map((d) => (
                    <span key={d} className="size-2 animate-bounce rounded-full bg-blue-500/70" style={{ animationDelay: `${d}ms` }} />
                  ))}
                </div>
              </Bubble>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <div className="border-t bg-background p-3">
            <div className="flex items-end gap-2 rounded-2xl border bg-muted/40 py-2 pl-4 pr-2 transition-all focus-within:border-blue-500 focus-within:bg-background focus-within:ring-4 focus-within:ring-blue-500/15">
              <textarea ref={inputRef} rows={1} value={input} maxLength={500} placeholder="Type your question…"
                onChange={(e) => { setInput(e.target.value); e.target.style.height = "auto"; e.target.style.height = `${Math.min(e.target.scrollHeight, 112)}px`; }}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
                className="max-h-28 flex-1 resize-none bg-transparent py-1.5 text-sm outline-none placeholder:text-muted-foreground" />
              <button type="button" aria-label="Send message" onClick={() => send()} disabled={!input.trim() || loading}
                className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-md transition-all hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100">
                <Send className="size-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-[11px] text-muted-foreground">AI can make mistakes. For quotes and exact details, please contact our team.</p>
          </div>
        </div>
      )}

      {/* ---------- Greeting bubble ---------- */}
      {!open && hint && (
        <button type="button" onClick={openChat}
          className="fixed bottom-10 right-24 z-[60] hidden rounded-2xl rounded-br-sm border bg-background px-4 py-2.5 text-left text-sm font-medium shadow-xl animate-in fade-in-0 slide-in-from-right-4 sm:right-28 sm:block">
          Hi there! <span className="text-blue-600 dark:text-blue-400">Need help?</span>
        </button>
      )}

      {/* ---------- Launcher: just the waving robot ---------- */}
      {!open && (
        <button type="button" aria-label="Open chat" onClick={openChat}
          className="fixed bottom-4 right-3 z-[60] transition-transform duration-300 hover:scale-110 active:scale-95 sm:right-5">
          <RobotBot className="size-20 drop-shadow-[0_10px_16px_rgba(37,99,235,0.45)]" online />
        </button>
      )}
    </>
  );
}