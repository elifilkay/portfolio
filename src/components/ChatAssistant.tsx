"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Lang } from "@/content/profile";
import { ui } from "@/content/ui";

type SourceRef = { n: number; sourceId: string; anchor: string; title: string };
type Msg = { role: "user" | "assistant"; content: string; sources?: SourceRef[]; error?: boolean; note?: "local" | "extract" };

// Tiny, safe renderer: "- " bullets, **bold**, and [n] citations → links to the cited section.
function renderAnswer(text: string, sources: SourceRef[] = []): ReactNode {
  const inline = (line: string, key: string) =>
    line.split(/(\*\*[^*]+\*\*|\[\d+(?:\s*,\s*\d+)*\])/g).map((part, i) => {
      const cite = part.match(/^\[([\d,\s]+)\]$/);
      if (cite) {
        return cite[1].split(",").map((num) => {
          const s = sources.find((x) => x.n === Number(num.trim()));
          return s ? (
            <a key={`${key}-${i}-${s.n}`} className="cite" href={s.anchor} title={s.title}>
              {s.n}
            </a>
          ) : null;
        });
      }
      if (part.startsWith("**") && part.endsWith("**")) return <strong key={`${key}-${i}`}>{part.slice(2, -2)}</strong>;
      return part;
    });

  const blocks: ReactNode[] = [];
  let list: ReactNode[] = [];
  const flush = () => {
    if (list.length) blocks.push(<ul key={`ul-${blocks.length}`}>{list}</ul>);
    list = [];
  };
  text.split("\n").forEach((raw, i) => {
    const line = raw.trim();
    const bullet = line.match(/^[-*•]\s+(.*)$/);
    if (bullet) list.push(<li key={i}>{inline(bullet[1], `l${i}`)}</li>);
    else {
      flush();
      if (line) blocks.push(<p key={i}>{inline(line, `p${i}`)}</p>);
    }
  });
  flush();
  return blocks;
}

export default function ChatAssistant({ lang }: { lang: Lang }) {
  const t = ui[lang].assistant;
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  async function ask(question: string) {
    question = question.trim();
    if (!question || busy) return;
    const history = messages.filter((m) => !m.error).map(({ role, content }) => ({ role, content }));
    setMessages((m) => [...m, { role: "user", content: question }, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);

    const patch = (fn: (m: Msg) => Msg) => setMessages((all) => [...all.slice(0, -1), fn(all[all.length - 1])]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ question, history, lang }),
      });
      if (!res.ok || !res.body) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error ?? "error");
      }
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      let buf = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += value;
        let nl: number;
        while ((nl = buf.indexOf("\n")) >= 0) {
          const line = buf.slice(0, nl);
          buf = buf.slice(nl + 1);
          if (!line.trim()) continue;
          const ev = JSON.parse(line);
          if (ev.type === "sources") patch((m) => ({ ...m, sources: ev.sources, note: ev.provider === "ollama" ? "local" : ev.provider === "extract" ? "extract" : undefined }));
          else if (ev.type === "fallback") patch((m) => ({ ...m, note: "extract" }));
          else if (ev.type === "delta") patch((m) => ({ ...m, content: m.content + ev.text }));
          else if (ev.type === "error") patch((m) => ({ ...m, content: ev.message, error: true }));
        }
      }
    } catch (e) {
      patch((m) => ({ ...m, content: e instanceof Error && e.message !== "error" ? e.message : t.failed, error: true }));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="chat">
      <div className="chat-log" ref={logRef} aria-live="polite">
        {messages.length === 0 && (
          <div className="suggestions">
            {t.suggestions.map((s) => (
              <button key={s} className="chip" onClick={() => ask(s)} disabled={busy}>
                {s}
              </button>
            ))}
          </div>
        )}
        {messages.map((m, i) => {
          if (m.role === "user") return <div key={i} className="bubble user">{m.content}</div>;
          const citedNums = new Set([...m.content.matchAll(/\[([\d,\s]+)\]/g)].flatMap((x) => x[1].split(",").map((n) => Number(n.trim()))));
          const cited = (m.sources ?? []).filter((s) => citedNums.has(s.n));
          return (
            <div key={i} className={`bubble bot${m.error ? " error" : ""}`}>
              {m.content ? renderAnswer(m.content, m.sources) : <p className="muted">{t.thinking}</p>}
              {!m.error && cited.length > 0 && (
                <div className="sources">
                  <span>{t.sources}:</span>
                  {cited.map((s) => (
                    <a key={s.n} href={s.anchor} className="source">
                      <b>{s.n}</b> {s.title}
                    </a>
                  ))}
                </div>
              )}
              {m.note && m.content && !m.error && <div className="local-note">{m.note === "local" ? t.localNote : t.extractNote}</div>}
            </div>
          );
        })}
      </div>
      <form
        className="chat-input"
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.placeholder}
          maxLength={500}
          aria-label={t.placeholder}
        />
        <button type="submit" disabled={busy || !input.trim()}>
          {t.send}
        </button>
      </form>
      <div className="chat-foot">
        <details>
          <summary>{t.how}</summary>
          <p>{t.howText}</p>
        </details>
        {messages.length > 0 && (
          <button className="link" onClick={() => setMessages([])} disabled={busy}>
            {t.clear}
          </button>
        )}
      </div>
    </div>
  );
}
