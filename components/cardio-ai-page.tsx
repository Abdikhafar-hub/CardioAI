"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useEffect, useRef, useState } from "react";
import { matchCardiologyQuestion } from "@/lib/matchCardiologyQuestion";

type Message = {
  id: string;
  role: "assistant" | "user";
  content: string;
};

const researchFocusAreas = [
  "Computational Cardiology",
  "Machine Learning",
  "ECG Analysis",
  "Cardiovascular Risk Prediction",
  "AI Assisted Diagnostics",
];

const initialMessages: Message[] = [
  {
    id: "assistant-intro",
    role: "assistant",
    content:
      "Hello, I'm Nocturnals CardioAI. Ask me a cardiology research question and I'll respond using my local prototype knowledge base.",
  },
];

function HeartPulseIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21s-6.7-4.35-9.18-8.1C.66 9.58 2.08 5 6.44 5c2.2 0 3.58 1.22 4.31 2.41C11.48 6.22 12.86 5 15.06 5 19.42 5 20.84 9.58 18.68 12.9 16.2 16.65 12 21 12 21Z" />
      <path d="M3.8 12h4.1l1.7-3.15L12.1 16l1.98-4h6.12" />
    </svg>
  );
}

function Avatar({ role }: { role: Message["role"] }) {
  if (role === "assistant") {
    return (
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-blue-600 to-sky-400 text-white shadow-[0_16px_30px_rgba(13,110,253,0.28)]">
        <HeartPulseIcon />
      </div>
    );
  }

  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 shadow-[inset_0_0_0_1px_rgba(148,163,184,0.25)]">
      <div className="h-5 w-5 rounded-full border-2 border-current border-b-0" />
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5">
      {[0, 1, 2].map((dot) => (
        <motion.span
          key={dot}
          className="h-2.5 w-2.5 rounded-full bg-blue-400"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -4, 0] }}
          transition={{
            duration: 1,
            repeat: Number.POSITIVE_INFINITY,
            delay: dot * 0.16,
          }}
        />
      ))}
    </div>
  );
}

export function CardioAIPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollAnchorRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    scrollAnchorRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const sendMessage = (question: string) => {
    const trimmed = question.trim();

    if (!trimmed || isTyping) {
      return;
    }

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setIsTyping(true);

    timerRef.current = setTimeout(() => {
      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: matchCardiologyQuestion(trimmed),
      };

      setMessages((current) => [...current, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(input);
  };

  return (
    <main className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 -z-10 h-[620px] hero-grid mask-fade" />
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-16 pt-5 sm:px-6 lg:px-8">
        <motion.nav
          className="glass-panel sticky top-5 z-30 mx-auto flex w-full max-w-6xl items-center justify-between rounded-full px-4 py-3 sm:px-6"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-blue-600 via-cyan-500 to-sky-300 text-white shadow-[0_18px_40px_rgba(13,110,253,0.25)]">
              <HeartPulseIcon />
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight text-slate-900">
                Nocturnals CardioAI
              </div>
              <div className="text-xs text-slate-500">
                AI Powered Cardiology Research Assistant
              </div>
            </div>
          </div>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-blue-700 uppercase ring-1 ring-blue-100">
            Beta
          </span>
        </motion.nav>

        <section className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-1 pb-14 pt-16 text-center sm:pt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm text-blue-700 shadow-sm backdrop-blur"
          >
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
           
          </motion.div>
          <motion.h1
            className="max-w-4xl text-balance text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-7xl"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            The Future of AI-Powered Cardiology Intelligence
          </motion.h1>
          <motion.p
            className="mt-6 max-w-3xl text-balance text-base leading-8 text-slate-600 sm:text-lg"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
          >
            Exploring the intersection of computational cardiology, machine
            learning, and cardiovascular research.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
          >
            <a
              href="#chat"
              className="rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-[0_18px_34px_rgba(13,110,253,0.28)] transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              Start Chat
            </a>
            <a
              href="#about"
              className="rounded-full border border-slate-200 bg-white/85 px-7 py-3 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700"
            >
              Learn More
            </a>
          </motion.div>
        </section>

        <motion.section
          id="chat"
          className="mx-auto w-full max-w-6xl"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="glass-panel overflow-hidden rounded-[32px]">
              <div className="border-b border-slate-100/80 px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <HeartPulseIcon />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                      Nocturnals CardioAI Assistant
                    </h2>
                    <p className="text-sm text-slate-500">
                      Prototype knowledge base with guided cardiology responses
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex h-[560px] flex-col">
                <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-6">
                  <AnimatePresence initial={false}>
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.28 }}
                        className={`flex items-start gap-3 ${
                          message.role === "user" ? "justify-end" : ""
                        }`}
                      >
                        {message.role === "assistant" && <Avatar role="assistant" />}
                        <div
                          className={`max-w-[86%] rounded-[24px] px-4 py-3 text-sm leading-7 shadow-sm sm:px-5 ${
                            message.role === "assistant"
                              ? "border border-blue-100/70 bg-white text-slate-700"
                              : "bg-linear-to-br from-blue-600 to-sky-500 text-white shadow-[0_14px_26px_rgba(13,110,253,0.24)]"
                          }`}
                        >
                          {message.content}
                        </div>
                        {message.role === "user" && <Avatar role="user" />}
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start gap-3"
                    >
                      <Avatar role="assistant" />
                      <div className="rounded-[24px] border border-blue-100/70 bg-white px-4 py-4 shadow-sm">
                        <TypingIndicator />
                      </div>
                    </motion.div>
                  )}
                  <div ref={scrollAnchorRef} />
                </div>

                <div className="border-t border-slate-100/80 px-4 py-4 sm:px-6">
                  <form onSubmit={handleSubmit} className="flex gap-3">
                    <input
                      value={input}
                      onChange={(event) => setInput(event.target.value)}
                      placeholder="Ask a cardiology question..."
                      className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-300 focus:ring-4 focus:ring-blue-100"
                    />
                    <button
                      type="submit"
                      disabled={isTyping}
                      className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      Send
                    </button>
                  </form>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[32px] bg-slate-950 p-6 text-white shadow-[0_30px_70px_rgba(15,23,42,0.26)]">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.22em] text-blue-100">
                  Vision Snapshot
                </div>
                <p className="mt-4 text-lg leading-8 text-slate-100">
                  Designed to demonstrate how a future cardiology copilot could
                  support research, education, and clinical intelligence with a
                  trustworthy conversational interface.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="mx-auto mt-16 w-full max-w-6xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
                Research Focus
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
                Building blocks for next-generation cardiovascular intelligence
              </h2>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {researchFocusAreas.map((area, index) => (
              <motion.div
                key={area}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                whileHover={{ y: -6 }}
                className="glass-panel rounded-[28px] p-5"
              >
                <div className="mb-4 h-12 w-12 rounded-2xl bg-linear-to-br from-blue-600 to-cyan-400 p-[1px]">
                  <div className="flex h-full w-full items-center justify-center rounded-2xl bg-white text-sm font-semibold text-blue-700">
                    0{index + 1}
                  </div>
                </div>
                <h3 className="text-base font-semibold leading-7 text-slate-900">
                  {area}
                </h3>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="about"
          className="mx-auto mt-16 w-full max-w-6xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass-panel rounded-[32px] p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
              Why Nocturnals CardioAI?
            </p>
            <p className="mt-5 max-w-4xl text-lg leading-9 text-slate-600">
              Nocturnals CardioAI is an early-stage research initiative exploring how
              artificial intelligence and computational cardiology can support
              the future of cardiovascular healthcare. The project focuses on
              understanding cardiac disease patterns, ECG interpretation,
              predictive modeling, and AI-assisted clinical decision support.
            </p>
          </div>
        </motion.section>

        <footer className="mx-auto mt-10 w-full max-w-6xl px-2 text-center text-sm leading-7 text-slate-500">
          For educational and research purposes only. This system does not
          provide medical diagnosis or treatment recommendations.
        </footer>
      </div>
    </main>
  );
}
