import { Menu } from "lucide-react";
import AccountMenu from "./AccountMenu";
import type { DashboardUser } from "../../types/dashboard";

interface DashboardHeaderProps {
  user: DashboardUser;
  pageTitle?: string;
  onOpenNavigation: () => void;
  onLogout: () => void;
  loggingOut: boolean;
}

export default function DashboardHeader({
  user,
  pageTitle,
  onOpenNavigation,
  onLogout,
  loggingOut,
}: DashboardHeaderProps) {
  const title = pageTitle ?? "Overview";

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#0B0B0D]/90 px-5 backdrop-blur-xl sm:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenNavigation}
          className="rounded-lg p-2 text-zinc-400 hover:bg-white/5 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu size={20} />
        </button>
        <div>
          <p className="text-sm font-medium">{title}</p>
          <p className="mt-0.5 text-[11px] text-zinc-600">
            Workspace / {pageTitle ?? "Dashboard"}
          </p>
        </div>
      </div>
      <AccountMenu user={user} onLogout={onLogout} loggingOut={loggingOut} />
    </header>
  );
}
