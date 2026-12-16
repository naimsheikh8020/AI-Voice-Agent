import { ChevronDown, LogOut, Settings } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import type { DashboardUser } from "../../types/dashboard";

interface AccountMenuProps {
  user: DashboardUser;
  onLogout: () => void;
  loggingOut: boolean;
}

export default function AccountMenu({
  user,
  onLogout,
  loggingOut,
}: AccountMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-3 rounded-lg p-2 transition hover:bg-white/[0.05]"
      >
        <div className="flex size-9 items-center justify-center rounded-full bg-pink-500/15 text-sm font-semibold text-pink-300">
          {user.name.charAt(0)}
        </div>
        <div className="hidden text-left sm:block">
          <p className="text-xs font-medium text-white">{user.name}</p>
          <p className="text-[11px] text-zinc-500">{user.plan} plan</p>
        </div>
        <ChevronDown size={15} className="text-zinc-500" />
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close account menu"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-30 cursor-default"
          />
          <div
            role="menu"
            className="absolute right-0 top-full z-40 mt-2 w-60 rounded-xl border border-white/10 bg-[#18181c] p-2 shadow-2xl"
          >
            <div className="border-b border-white/[0.08] px-3 py-3">
              <p className="text-sm font-medium text-white">{user.name}</p>
              <p className="mt-1 truncate text-xs text-zinc-500">
                {user.email}
              </p>
            </div>
            <Link
              role="menuitem"
              to="/dashboard/settings"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-zinc-300 hover:bg-white/[0.06]"
            >
              <Settings size={16} />
              Account settings
            </Link>
            <button
              type="button"
              role="menuitem"
              onClick={onLogout}
              disabled={loggingOut}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-400 transition hover:bg-red-400/10 disabled:opacity-50"
            >
              <LogOut size={16} />
              {loggingOut ? "Signing out..." : "Sign out"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
