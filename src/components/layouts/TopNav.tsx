import { NavLink } from "react-router";
import { Bell, Search, Zap } from "lucide-react";
import { IconButton } from "../ui/IconButton";
import { cn } from "../../lib/cn";

const navItems = [
  { to: "/", label: "Overview" },
  { to: "/floors", label: "Floors" },
  { to: "/devices", label: "Devices" },
  { to: "/alerts", label: "Alerts" },
  { to: "/reports", label: "Reports" },
  { to: "/automations", label: "Automations" },
  { to: "/settings", label: "Settings" },
];

export function TopNav() {
  return (
    <header className="flex items-center justify-between gap-6">
      <div className="flex items-center gap-2.5">
        <span className="flex size-10 items-center justify-center rounded-full bg-accent">
          <Zap className="size-5" />
        </span>
        <span className="text-lg font-semibold">Voltra</span>
      </div>

      <nav aria-label="Main" className="flex items-center gap-1 rounded-full bg-white/80 p-1.5">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                isActive ? "bg-ink text-white" : "text-muted hover:text-ink",
              )
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <IconButton label="Search">
          <Search className="size-5" />
        </IconButton>
        <IconButton label="Notifications" className="relative">
          <Bell className="size-5" />
          <span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-critical-text" />
        </IconButton>
        <span className="flex size-11 items-center justify-center rounded-full bg-ink text-sm font-medium text-white">
          HS
        </span>
      </div>
    </header>
  );
}