"use client";

import { Attempt } from "@/lib/types";

interface Props {
  attempts: Attempt[];
}

export default function HistoryList({ attempts }: Props) {
  if (attempts.length === 0) {
    return (
      <div className="text-[13px] text-text-dim italic">
        No attempts yet — your first try will show up here.
      </div>
    );
  }

  const recent = [...attempts].slice(-4).reverse();

  return (
    <div>
      {recent.map((item, idx) => {
        const attemptNum = attempts.length - idx;
        return (
          <div key={item.timestamp} className="mb-4 text-[13px]">
            <div className="bg-white/[0.03] rounded-[3px] px-3.5 py-3">
              <div className="font-mono text-[10.5px] text-text-dim mb-1.5 flex justify-between">
                <span>Attempt {attemptNum}</span>
                <span>{item.overall != null ? `${item.overall}% clear` : ""}</span>
              </div>
              <div className="text-text-soft leading-[1.5] max-h-[90px] overflow-hidden">
                {item.text}
              </div>
            </div>  
          </div>
        );
      })}
    </div>
  );
}
