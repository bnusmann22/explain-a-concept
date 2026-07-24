"use client";

import { useEffect, useMemo, useState } from "react";
import { CONCEPTS } from "@/lib/concepts";
import { Feedback, HistoryMap } from "@/lib/types";
import ConceptSelector from "@/components/ConceptSelector";
import ExplanationPaper from "@/components/ExplanationPaper";
import FeedbackCard from "@/components/FeedbackCard";
import HistoryList from "@/components/HistoryList";

const STORAGE_KEY = "explain-a-concept:history";

export default function Home() {
  const [concept, setConcept] = useState(CONCEPTS[0]);
  const [text, setText] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [history, setHistory] = useState<HistoryMap>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hydrated, setHydrated] = useState(false);

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) setHistory(JSON.parse(stored));
    } catch {
      // ignore corrupt storage
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist history whenever it changes
  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }, [history, hydrated]);

  const wordCount = useMemo(() => {
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    return `${words} ${words === 1 ? "word" : "words"}`;
  }, [text]);

  function handleConceptChange(next: string) {
    setConcept(next);
    setText("");
    setFeedback(null);
    setError("");
  }

  async function handleSubmit() {
    const trimmed = text.trim();
    if (trimmed.length < 15) {
      setError("Write a bit more before submitting — a sentence or two isn't enough to grade.");
      return;
    }

    setError("");
    setFeedback(null);
    setLoading(true);

    try {
      const res = await fetch("/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ concept, explanation: trimmed }),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || "Request failed");
      }

      const fb: Feedback = await res.json();
      setFeedback(fb);

      setHistory((prev) => {
        const existing = prev[concept] || [];
        return {
          ...prev,
          [concept]: [
            ...existing,
            { text: trimmed, overall: fb.audience_suitability ?? null, timestamp: Date.now() },
          ],
        };
      });
    } catch (err) {
      console.error(err);
      setError("Something went wrong getting feedback. Try again in a moment.");
    } finally {
      setLoading(false);
    }
  }

  const conceptHistory = history[concept] || [];

  return (
    <div className="max-w-[760px] mx-auto">
      <header className="mb-7">
        <div className="font-mono text-xs tracking-[0.14em] uppercase text-marigold mb-1.5">
          Daily Practice — 01
        </div>
        <h1 className="font-display text-[34px] font-normal m-0 mb-2 text-text-soft tracking-[0.01em]">
          Explain a Concept
        </h1>
        <p className="text-text-dim text-[14.5px] leading-[1.5] max-w-[56ch] m-0">
          Pick a concept. Explain it in your own words. Get specific feedback on where the
          explanation breaks down — then try again.
        </p>
      </header>

      <ConceptSelector currentConcept={concept} onChange={handleConceptChange} />

      <ExplanationPaper concept={concept} value={text} onChange={setText} />

      <div className="flex justify-between items-center mt-1 mb-[30px]">
        <span className="font-mono text-xs text-text-dim">{wordCount}</span>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-marigold text-ink-bg border-none font-mono font-medium text-[13px] px-5 py-[11px] rounded-[3px] cursor-pointer tracking-[0.02em] transition-colors hover:enabled:bg-marigold-light disabled:bg-marigold-dim disabled:cursor-default disabled:opacity-60"
        >
          Get feedback
        </button>
      </div>

      {loading && (
        <div className="font-mono text-[12.5px] text-marigold -mt-5 mb-6">
          grading your explanation...
        </div>
      )}

      {error && (
        <div className="font-mono text-[12.5px] text-pen-red mb-4">{error}</div>
      )}

      {feedback && <FeedbackCard feedback={feedback} />}

      <div className="mt-[34px]">
        <div className="font-mono text-xs uppercase tracking-[0.1em] text-text-dim mb-3 border-b border-text-dim/15 pb-2">
          Attempts on this concept
        </div>
        <HistoryList attempts={conceptHistory} />
      </div>
    </div>
  );
}
