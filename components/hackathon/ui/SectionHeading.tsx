import type { ReactNode } from "react";

interface SectionHeadingProps {
  label: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto items-center" : "text-left items-start";
  const textClass = light ? "text-white" : "text-adventure-ink";
  const mutedClass = light ? "text-white/75" : "text-adventure-muted";

  return (
    <div className={`max-w-2xl mb-12 md:mb-14 flex flex-col ${alignClass}`}>
      <span className={`cinematic-section-label ${light ? "!text-white/70" : ""}`}>{label}</span>
      <div className={`cinematic-divider ${align === "center" ? "mx-auto" : ""}`} />
      <h2
        className={`font-serif font-bold text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.12] mb-4 tracking-tight ${textClass}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`text-sm md:text-base leading-relaxed max-w-xl ${mutedClass}`}>{description}</p>
      )}
    </div>
  );
}
