import type { PropsWithChildren } from "react";

type SectionRevealProps = PropsWithChildren<{
  className?: string;
  delay?: number;
}>;

export default function SectionReveal({ children, className = "", delay = 0 }: SectionRevealProps) {
  const style = delay > 0 ? { animationDelay: `${delay}s` } : undefined;

  return (
    <div style={style} className={["content-reveal", className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}
