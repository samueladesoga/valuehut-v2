import React from "react";

const tones = {
  blue: "text-[#05688F]",
  orange: "text-[#FAAD66]",
  rust: "text-[#A3540F]",
};

export default function Eyebrow({
  children,
  tone = "blue",
  className = "",
}: {
  children: React.ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <p
      className={`font-secondary text-2xs font-semibold uppercase tracking-[2px] ${tones[tone]} ${className}`}
    >
      {children}
    </p>
  );
}
