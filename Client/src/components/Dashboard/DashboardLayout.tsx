import type { ReactNode } from "react";
import type { DashboardUser } from "../../types/dashboard";
import DashboardHeader from "./DashboardHeader";
import DashboardSidebar from "./DashboardSidebar";
import MobileNavigation from "./MobileNavigation";

interface DashboardLayoutProps {
  user: DashboardUser;
  pageTitle?: string;
  children: ReactNode;
  mobileNavigationOpen: boolean;
  onOpenNavigation: () => void;
  onCloseNavigation: () => void;
  onLogout: () => void;
  loggingOut: boolean;
}

export default function DashboardLayout({
  user,
  pageTitle,
  children,
  mobileNavigationOpen,
  onOpenNavigation,
  onCloseNavigation,
  onLogout,
  loggingOut,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white">
      <DashboardSidebar
        user={user}
        onLogout={onLogout}
        loggingOut={loggingOut}
      />
      <MobileNavigation
        open={mobileNavigationOpen}
        onClose={onCloseNavigation}
        onLogout={onLogout}
        loggingOut={loggingOut}
      />
      <main className="min-h-screen lg:pl-[250px]">
        <DashboardHeader
          user={user}
          pageTitle={pageTitle}
          onOpenNavigation={onOpenNavigation}
          onLogout={onLogout}
          loggingOut={loggingOut}
        />
        <div className="mx-auto max-w-[1450px] space-y-8 p-5 sm:p-8">
          {children}
          <footer className="flex flex-col justify-between gap-2 border-t border-white/[0.07] py-6 text-[11px] text-zinc-600 sm:flex-row">
            <p>© 2026 Trivexa AI. All rights reserved.</p>
            <p>Built for smarter business conversations.</p>
          </footer>
        </div>
      </main>
    </div>
  );
}
