import { BriefcaseBusiness, Home, Mail } from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Главная", icon: Home },
  { to: "/projects", label: "Проекты", icon: BriefcaseBusiness },
  { to: "/contacts", label: "Контакты", icon: Mail }
];

export default function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-white/[0.065] px-3 py-2 shadow-xl shadow-black/25 backdrop-blur-md">
        <NavLink
          to="/"
          className="group flex min-w-0 items-center gap-2 rounded-full px-3 py-2 text-sm font-black uppercase tracking-normal text-white"
          aria-label="На главную"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-neon-lime shadow-[0_0_18px_rgba(184,255,95,0.75)]" />
          <span className="truncate">Portfolio</span>
        </NavLink>

        <div className="flex items-center gap-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                [
                  "group relative flex h-10 items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold transition duration-300 sm:px-4",
                  isActive
                    ? "text-ink"
                    : "text-white/68 hover:bg-white/10 hover:text-white"
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute inset-0 rounded-full bg-white" />
                  )}
                  <Icon className="relative z-10 h-4 w-4" strokeWidth={2.2} />
                  <span className="relative z-10 hidden sm:inline">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
