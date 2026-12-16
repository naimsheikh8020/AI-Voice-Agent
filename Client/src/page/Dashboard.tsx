import { useRef, useState } from "react";
import type { MessageResponse } from "../types/auth";
import type { SetupChecklistItem } from "../types/dashboard";
import {
  AssistantCapabilities,
  AssistantStatus,
  DashboardLayout,
  KnowledgeBasePreview,
  SetupChecklist,
  UsageSection,
  WelcomeSection,
  WorkspaceMetrics,
} from "../component/Dashboard";
import { dashboardUser } from "../data/dashboard";

interface DashboardProps {
  logout: () => Promise<MessageResponse>;
}

export default function Dashboard({ logout }: DashboardProps) {
  const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const logoutInProgress = useRef(false);

  const usagePercent = Math.min(
    (dashboardUser.totalMessages / dashboardUser.requestLimit) * 100,
    100
  );
  const remainingMessages = Math.max(
    dashboardUser.requestLimit - dashboardUser.totalMessages,
    0
  );
  const setupItems: SetupChecklistItem[] = [
    { label: "Business profile", complete: Boolean(dashboardUser.businessName) },
    { label: "Knowledge pages", complete: dashboardUser.pages.length > 0 },
    {
      label: "Assistant configuration",
      complete: dashboardUser.isSetUpComplete,
    },
  ];

  const handleLogout = async () => {
    if (logoutInProgress.current) return;

    logoutInProgress.current = true;
    setLoggingOut(true);

    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
      logoutInProgress.current = false;
      setLoggingOut(false);
    }
  };

  return (
    <DashboardLayout
      user={dashboardUser}
      mobileNavigationOpen={mobileNavigationOpen}
      onOpenNavigation={() => setMobileNavigationOpen(true)}
      onCloseNavigation={() => setMobileNavigationOpen(false)}
      onLogout={handleLogout}
      loggingOut={loggingOut}
    >
      <WelcomeSection userName={dashboardUser.name} />
      <AssistantStatus user={dashboardUser} />
      <WorkspaceMetrics
        user={dashboardUser}
        remainingMessages={remainingMessages}
      />
      <section className="grid gap-5 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <UsageSection
            user={dashboardUser}
            usagePercent={usagePercent}
            remainingMessages={remainingMessages}
          />
        </div>
        <div className="xl:col-span-2">
          <SetupChecklist items={setupItems} />
        </div>
      </section>
      <section className="grid gap-5 md:grid-cols-2">
        <AssistantCapabilities
          enableVoice={dashboardUser.enableVoice}
          enableNavigation={dashboardUser.enableNavigation}
        />
        <KnowledgeBasePreview pages={dashboardUser.pages} />
      </section>
    </DashboardLayout>
  );
}
