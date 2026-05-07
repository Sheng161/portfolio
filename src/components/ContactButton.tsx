import type { LucideIcon } from "lucide-react";

type ContactButtonProps = {
  href: string;
  label: string;
  icon: LucideIcon;
  accent: "cyan" | "rose";
};

const accentClass = {
  cyan: "hover:border-neon-cyan/70 hover:shadow-glow",
  rose: "hover:border-neon-rose/70 hover:shadow-rose-glow"
};

export default function ContactButton({ href, label, icon: Icon, accent }: ContactButtonProps) {
  return (
    <a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
      className={[
        "group flex w-full items-center justify-center gap-3 rounded-2xl border border-white/12 bg-white/[0.065] px-6 py-5 text-base font-bold text-white shadow-xl shadow-black/25 backdrop-blur-md transition duration-200 hover:-translate-y-1 hover:scale-[1.01] hover:bg-white/[0.09] sm:text-lg",
        accentClass[accent]
      ].join(" ")}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/10 transition group-hover:border-white/32">
        <Icon className="h-5 w-5" strokeWidth={2.2} />
      </span>
      <span>{label}</span>
    </a>
  );
}
