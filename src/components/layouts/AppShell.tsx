import { Outlet } from "react-router";
import { TopNav } from "./TopNav";

export function AppShell() {
  return (
    <div className="min-h-screen p-7">
      <div className="mx-auto flex max-w-[1864px] flex-col gap-7">
        <TopNav />
        <Outlet />
      </div>
    </div>
  );
}