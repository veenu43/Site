"use client";

import { FormEvent, KeyboardEvent, useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const starterPrompts = [
  "What is your strongest enterprise architecture experience?",
  "How did you approach cloud migration and modernization?",
  "What leadership value do you bring to transformation programs?",
];

export default function DigitalTwinChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi, I am Vinit's Digital Twin. Ask me anything about my career journey, architecture leadership, and modernization experience.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSend = useMemo(() => input.trim().length > 0 && !loading, [input, loading]);

  const sendMessage = async (rawPrompt?: string) => {
    const text = (rawPrompt ?? input).trim();
    if (!text || loading) return;

    const nextMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/digital-twin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(data.error || "Failed to get a response.");
      }

      setMessages((prev) => [...prev, { role: "assistant", content: data.reply as string }]);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage();
  };

  const onInputKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (canSend) {
        void sendMessage();
      }
    }
  };

  return (
    <section className="panel chatPanel">
      <div className="chatHeading">
        <h2>Digital Twin Chat</h2>
        <p>Ask career questions and get AI answers powered by OpenRouter.</p>
      </div>

      <div className="promptRow">
        {starterPrompts.map((prompt) => (
          <button
            type="button"
            className="promptChip"
            key={prompt}
            onClick={() => void sendMessage(prompt)}
            disabled={loading}
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="chatStream" aria-live="polite">
        {messages.map((message, index) => (
          <article
            key={`${message.role}-${index}`}
            className={`bubble ${message.role === "user" ? "bubbleUser" : "bubbleAssistant"}`}
          >
            <p className="bubbleRole">{message.role === "user" ? "You" : "Digital Twin"}</p>
            <div className="messageBody markdownBody">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
            </div>
          </article>
        ))}
        {loading && (
          <article className="bubble bubbleAssistant">
            <p className="bubbleRole">Digital Twin</p>
            <div className="messageBody">
              <p className="messageParagraph">Thinking...</p>
            </div>
          </article>
        )}
      </div>

      <form onSubmit={onSubmit} className="chatForm">
        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={onInputKeyDown}
          placeholder="Ask about architecture leadership, cloud migration, or transformation wins..."
          rows={3}
          className="chatInput"
        />
        <div className="chatActionRow">
          {error ? <p className="chatError">{error}</p> : <span />}
          <button type="submit" className="btn btnPrimary" disabled={!canSend}>
            {loading ? "Sending..." : "Send"}
          </button>
        </div>
      </form>
    </section>
  );
}
