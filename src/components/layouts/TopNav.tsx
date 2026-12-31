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
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <div className="order-1 flex h-11.25 items-center gap-1 rounded-full bg-white px-3">
        <img src={logomark} alt="" className="h-5.25 w-7.25" />
        <span className="text-[17px]">Voltra</span>
        <span className="self-start pt-2.5 text-[8px] text-faint">®</span>
      </div>

      <nav
        aria-label="Main"
        className="order-3 flex w-full items-center gap-0.5 overflow-x-auto rounded-full bg-track p-1 [scrollbar-width:none] xl:order-2 xl:w-auto"
      >
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              cn(
                "shrink-0 rounded-full px-4 py-2.5 text-[14.5px] leading-[18px] whitespace-nowrap transition-colors xl:px-5.5",
                isActive ? "bg-white shadow-[0_1px_4px_rgba(0,0,0,0.05)]" : "hover:bg-white/50",
              )
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="order-2 flex items-center gap-1.5 xl:order-3">
        <IconButton label="Notifications">
          <Bell className="size-4.5" strokeWidth={1.75} />
        </IconButton>
        <IconButton label="Messages" className="hidden md:inline-flex">
          <Mail className="size-4.5" strokeWidth={1.75} />
        </IconButton>
        <span className="hidden size-12 items-center justify-center rounded-full bg-linear-135 from-[#fbd86a] to-[#a9c3f7] text-sm font-medium md:flex">
          RP
        </span>
        <button
          type="button"
          aria-label="Search"
          className="flex h-12 items-center gap-2 rounded-full bg-ink px-4 text-[14.5px] text-white lg:px-5"
        >
          <Search className="size-4" strokeWidth={1.75} />
          <span className="hidden lg:inline">Search</span>
        </button>
      </div>
    </header>
  );
}