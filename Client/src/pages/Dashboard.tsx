import { useRef, useState } from "react";
import type { MessageResponse } from "../types/auth";
import type { DashboardUser, SetupChecklistItem } from "../types/dashboard";

import {
  AssistantCapabilities,
  AssistantSettings,
  AssistantStatus,
  DashboardLayout,
  KnowledgeBaseEditor,
  KnowledgeBasePreview,
  SetupChecklist,
  UsageSection,
  WelcomeSection,
  WorkspaceMetrics,
} from "../components/Dashboard";

import { useCurrentUser } from "../hooks/auth/useCurrentUser";
import PopupDesignEditor from "../components/Dashboard/PopupDesignEditor";

interface DashboardProps {
  logout: () => Promise<MessageResponse>;
  pageTitle?: string;
}

export default function Dashboard({ logout, pageTitle }: DashboardProps) {
  const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const logoutInProgress = useRef(false);

  const { data: userData, isLoading, isError } = useCurrentUser();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-zinc-400">
        Loading dashboard...
      </div>
    );
  }

  const currentUser = userData?.user;

  if (isError || !currentUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-zinc-400">
        Unable to load your dashboard. Please try again.
      </div>
    );
  }

  const user: DashboardUser = {
    ...currentUser,
    pages: Array.isArray(currentUser.pages) ? currentUser.pages : [],
    knowledgeBase: Array.isArray((currentUser as any).knowledgeBase)
      ? (currentUser as any).knowledgeBase
      : [],
  };

  const usagePercent =
    user.requestLimit > 0
      ? Math.min((user.totalMessages / user.requestLimit) * 100, 100)
      : 0;

  const remainingMessages = Math.max(
    user.requestLimit - user.totalMessages,
    0
  );

  const knowledgeCount =
    user.pages.length + (user.knowledgeBase?.length ?? 0);

  const setupItems: SetupChecklistItem[] = [
    {
      label: "Business profile",
      complete: Boolean(user.businessName),
    },
    {
      label: "Knowledge pages",
      complete: knowledgeCount > 0,
    },
    {
      label: "Assistant configuration",
      complete: user.isSetUpComplete,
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
      user={user}
      pageTitle={pageTitle}
      mobileNavigationOpen={mobileNavigationOpen}
      onOpenNavigation={() => setMobileNavigationOpen(true)}
      onCloseNavigation={() => setMobileNavigationOpen(false)}
      onLogout={handleLogout}
      loggingOut={loggingOut}
    >
      {pageTitle === "AI Assistant" ? (
        <AssistantSettings user={currentUser} />
      ) : pageTitle === "Popup Design" ? (
        <PopupDesignEditor user={currentUser} />
      ) : pageTitle === "Knowledge Base" ? (
        <KnowledgeBaseEditor user={currentUser} />
      ) : pageTitle ? (
        <section>
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            {pageTitle}
          </h1>
        </section>
      ) : (
        <>
          <WelcomeSection userName={user.name} />

          <AssistantStatus user={user} />

          <WorkspaceMetrics
            user={user}
            remainingMessages={remainingMessages}
          />

          <section className="grid gap-5 xl:grid-cols-5">
            <div className="xl:col-span-3 [&>section]:h-full">
              <UsageSection
                user={user}
                usagePercent={usagePercent}
                remainingMessages={remainingMessages}
              />
            </div>

            <div className="xl:col-span-2 [&>section]:h-full">
              <SetupChecklist items={setupItems} />
            </div>
          </section>

          <section className="grid gap-5 md:grid-cols-2">
            <AssistantCapabilities
              enableVoice={user.enableVoice}
              enableNavigation={user.enableNavigation}
            />

            <KnowledgeBasePreview
              pages={user.pages}
              knowledgeBase={user.knowledgeBase}
            />
          </section>
        </>
      )}
    </DashboardLayout>
  );
}