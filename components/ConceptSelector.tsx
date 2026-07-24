"use client";

import { CONCEPTS } from "@/lib/concepts";

interface Props {
  currentConcept: string;
  onChange: (concept: string) => void;
}

export default function ConceptSelector({ currentConcept, onChange }: Props) {
  function handleShuffle() {
    const others = CONCEPTS.filter((c) => c !== currentConcept);
    const next = others[Math.floor(Math.random() * others.length)];
    onChange(next);
  }

  return (
    <div className="flex items-center gap-2.5 my-6 flex-wrap">
      <select
        value={currentConcept}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 min-w-[200px] bg-ink-deep text-text-soft border border-marigold/35 px-3 py-[9px] font-mono text-[13px] rounded-[3px] outline-none focus:border-marigold"
      >
        {CONCEPTS.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <button
        onClick={handleShuffle}
        className="bg-transparent border border-text-dim/40 text-text-dim font-mono text-xs px-3.5 py-[9px] rounded-[3px] cursor-pointer transition-colors hover:border-marigold hover:text-marigold"
      >
        shuffle
      </button>
    </div>
  );
}
