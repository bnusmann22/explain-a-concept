"use client";

interface Props {
  concept: string;
  value: string;
  onChange: (value: string) => void;
}

export default function ExplanationPaper({ concept, value, onChange }: Props) {
  return (
    <div className="bg-paper text-text-paper rounded-sm px-[22px] pt-[22px] pb-[18px] relative shadow-[0_18px_40px_rgba(0,0,0,0.35)] mb-2">
      <div className="absolute top-0 left-[34px] bottom-0 w-px bg-pen-red/[0.18]" />
      <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-pen-red mb-2.5">
        Explain: {concept}
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Write your explanation here. Write it like you're talking to someone who's never heard the term before..."
        className="w-full min-h-[160px] resize-y border-none bg-transparent font-sans text-[15.5px] leading-[1.85] text-text-paper outline-none pl-[18px]"
      />
    </div>
  );
}
