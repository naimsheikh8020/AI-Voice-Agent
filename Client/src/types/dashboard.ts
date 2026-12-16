import type { LucideIcon } from "lucide-react";

export interface DashboardUser {
  name: string;
  email: string;
  assistantName: string;
  businessName: string;
  totalMessages: number;
  requestLimit: number;
  plan: string;
  geminiStatus: "active" | "inactive";
  isSetUpComplete: boolean;
  enableVoice: boolean;
  enableNavigation: boolean;
  pages: Array<{ name: string; path: string }>;
}

export interface DashboardNavigationItem {
  name: string;
  icon: LucideIcon;
  path: string;
  end?: boolean;
}

export interface SetupChecklistItem {
  label: string;
  complete: boolean;
}
