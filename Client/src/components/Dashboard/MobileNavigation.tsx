import { LogOut, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { dashboardNavigation } from "../../data/dashboard";

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  onLogout: () => void;
  loggingOut: boolean;
}

export default function MobileNavigation({
  open,
  onClose,
  onLogout,
  loggingOut,
}: MobileNavigationProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        aria-label="Close navigation"
        onClick={onClose}
        className="absolute inset-0 bg-black/70"
      />
      <aside className="relative flex h-full w-[280px] flex-col border-r border-white/10 bg-[#101014]">
        <div className="flex h-[76px] items-center justify-between border-b border-white/[0.07] px-5">
          <span className="font-semibold">
            Trivexa <span className="text-pink-400">AI</span>
          </span>
          <button type="button" onClick={onClose} aria-label="Close navigation">
            <X size={20} />
          </button>
        </div>
        <nav className="space-y-1 p-4">
          {dashboardNavigation.map(({ name, icon: Icon, path, end }) => (
            <NavLink
              key={name}
              to={path}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm ${
                  isActive
                    ? "bg-pink-500/10 text-pink-300"
                    : "text-zinc-400 hover:bg-white/5"
                }`
              }
            >
              <Icon size={17} />
              {name}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          onClick={onLogout}
          disabled={loggingOut}
          className="mt-auto flex items-center gap-3 border-t border-white/10 p-5 text-sm text-red-400 disabled:opacity-50"
        >
          <LogOut size={17} />
          {loggingOut ? "Signing out..." : "Sign out"}
        </button>
      </aside>
    </div>
  );
}
