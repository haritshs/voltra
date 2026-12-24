import { Outlet } from "react-router";
import { TopNav } from "./TopNav";

export function AppShell() {
  return (
    <div className="relative min-h-screen overflow-hidden px-7 pt-5.5 pb-7">
      <div aria-hidden className="pointer-events-none absolute -bottom-30 -left-62.5 h-125 w-175 rounded-full bg-[#fce7a6]/55 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -right-70 -bottom-17.5 h-125 w-175 rounded-full bg-[#d6e2fb]/60 blur-[120px]" />
      <div className="relative mx-auto flex max-w-[1864px] flex-col">
        <TopNav />
        <Outlet />
      </div>
    </div>
  );
}