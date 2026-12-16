import { ArrowUpRight, LogOut, Sparkles, Zap } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { dashboardNavigation } from "../../data/dashboard";
import type { DashboardUser } from "../../types/dashboard";

interface DashboardSidebarProps {
  user: DashboardUser;
  onLogout: () => void;
  loggingOut: boolean;
}

export default function DashboardSidebar({
  user,
  onLogout,
  loggingOut,
}: DashboardSidebarProps) {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[250px] flex-col border-r border-white/[0.07] bg-[#0E0E11] lg:flex">
      <Link
        to="/dashboard"
        className="flex h-[76px] items-center gap-3 border-b border-white/[0.07] px-6"
      >
        <div className="flex size-9 items-center justify-center rounded-lg bg-pink-500/10">
          <Sparkles size={19} className="text-pink-400" />
        </div>
        <div>
          <h1 className="text-base font-semibold tracking-tight">
            Trivexa <span className="text-pink-400">AI</span>
          </h1>
          <p className="mt-0.5 text-[9px] tracking-[2px] text-zinc-600">
            WORKSPACE
          </p>
        </div>
      </Link>

      <div className="px-4 py-8">
        <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[1.5px] text-zinc-600">
          Workspace
        </p>
        <nav className="space-y-1">
          {dashboardNavigation.map(({ name, icon: Icon, path, end }) => (
            <NavLink
              key={name}
              to={path}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] transition ${
                  isActive
                    ? "bg-pink-500/[0.10] text-pink-300"
                    : "text-zinc-500 hover:bg-white/[0.04] hover:text-white"
                }`
              }
            >
              <Icon size={17} />
              {name}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto border-t border-white/[0.07] p-4">
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
          <div className="flex items-center gap-2">
            <Zap size={15} className="text-pink-400" />
            <span className="text-xs font-semibold">Your subscription</span>
          </div>
          <p className="mt-2 text-xs text-zinc-500">
            You are currently using the {user.plan} plan.
          </p>
          <Link
            to="/dashboard/billing"
            className="mt-4 flex items-center justify-between text-xs font-medium text-pink-300 hover:text-pink-200"
          >
            Manage plan <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="mt-5 flex items-center gap-3 px-1">
          <div className="flex size-9 items-center justify-center rounded-full bg-pink-500/15 text-sm font-semibold text-pink-300">
            {user.name.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium">{user.name}</p>
            <p className="text-[11px] text-zinc-600">{user.plan} member</p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            disabled={loggingOut}
            title="Sign out"
            aria-label={loggingOut ? "Signing out" : "Sign out"}
            className="rounded-lg p-2 text-zinc-500 transition hover:bg-red-400/10 hover:text-red-400 disabled:opacity-50"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
