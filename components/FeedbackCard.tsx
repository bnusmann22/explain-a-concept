"use client";

import { Feedback } from "@/lib/types";

interface Props {
  feedback: Feedback;
}

export default function FeedbackCard({ feedback }: Props) {
  const dims = [
    { name: "Accuracy", score: feedback.accuracy_score, note: feedback.accuracy_note },
    { name: "Clarity", score: feedback.clarity_score, note: feedback.clarity_note },
    { name: "Simplicity", score: feedback.simplicity_score, note: feedback.simplicity_note },
  ];

  return (
    <div className="bg-ink-deep border border-marigold/20 rounded-[3px] p-[22px] mb-[22px] animate-rise">
      <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-dim mb-4">
        Feedback
        {feedback.audience_suitability != null
          ? ` — ${feedback.audience_suitability}% of beginners would follow this`
          : ""}
      </div>

      {dims.map((d) => (
        <div key={d.name}>
          <div className="flex items-baseline gap-3.5 mb-3.5">
            <div className="font-mono text-[12.5px] w-[86px] shrink-0 text-text-soft">
              {d.name}
            </div>
            <div className="flex-1 h-1.5 bg-white/[0.08] rounded-[3px] overflow-hidden relative top-px">
              <div
                className="h-full bg-gradient-to-r from-pen-red to-marigold rounded-[3px] transition-[width] duration-500 ease-out"
                style={{ width: `${(d.score / 5) * 100}%` }}
              />
            </div>
            <div className="font-mono text-xs text-marigold w-[34px] text-right">
              {d.score}/5
            </div>
          </div>
          <div className="text-[13.5px] text-text-dim leading-[1.5] mt-1 mb-3.5 ml-[100px]">
            {d.note}
          </div>
        </div>
      ))}

      {feedback.missing_points && feedback.missing_points.length > 0 && (
        <div className="border-t border-dashed border-marigold/25 pt-3.5 mt-1.5">
          <div className="font-mono text-[11px] text-pen-red uppercase tracking-[0.1em] mb-2">
            Missing or underdeveloped
          </div>
          {feedback.missing_points.map((p, i) => (
            <p key={i} className="text-[13.5px] leading-[1.55] text-text-soft mb-2 last:mb-0">
              — {p}
            </p>
          ))}
        </div>
      )}

      {feedback.try_instead && (
        <div className="border-t border-dashed border-marigold/25 pt-3.5 mt-3.5">
          <div className="font-mono text-[11px] text-pen-red uppercase tracking-[0.1em] mb-2">
            Try instead
          </div>
          <p className="italic text-marigold text-[13.5px] leading-[1.55] m-0">
            &ldquo;{feedback.try_instead}&rdquo;
          </p>
        </div>
      )}
    </div>
  );
}
