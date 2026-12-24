import { NavLink } from "react-router";
import { Bell, Mail, Search } from "lucide-react";
import { IconButton } from "../ui/IconButton";
import { cn } from "../../lib/cn";
import logomark from "../../assets/logomark.svg";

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
      <div className="flex h-11.25 items-center gap-1 rounded-full bg-white px-3">
        <img src={logomark} alt="" className="h-5.25 w-7.25" />
        <span className="text-[17px]">Voltra</span>
        <span className="self-start pt-2.5 text-[8px] text-faint">®</span>
      </div>

      <nav aria-label="Main" className="flex items-center gap-0.5 rounded-full bg-track p-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              cn(
                "rounded-full px-5.5 py-2.5 text-[14.5px] leading-[18px] transition-colors",
                isActive ? "bg-white shadow-[0_1px_4px_rgba(0,0,0,0.05)]" : "hover:bg-white/50",
              )
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-1.5">
        <IconButton label="Notifications">
          <Bell className="size-4.5" strokeWidth={1.75} />
        </IconButton>
        <IconButton label="Messages">
          <Mail className="size-4.5" strokeWidth={1.75} />
        </IconButton>
        <span className="flex size-12 items-center justify-center rounded-full bg-linear-135 from-[#fbd86a] to-[#a9c3f7] text-sm font-medium">
          RP
        </span>
        <button type="button" className="flex h-12 items-center gap-2 rounded-full bg-ink px-5 text-[14.5px] text-white">
          <Search className="size-4" strokeWidth={1.75} />
          Search
        </button>
      </div>
    </header>
  );
}