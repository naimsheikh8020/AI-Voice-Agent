import type { LucideIcon } from "lucide-react";
import type { KnowledgePage } from "./auth";

export interface DashboardKnowledgeEntry {
  _id: string;
  title: string;
  content: string;
  sourceUrl?: string;
  sourceType?: string;
  keywords?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface DashboardUser {
  name: string;
  email: string;
  assistantName: string;
  businessName: string;
  totalMessages: number;
  requestLimit: number;
  plan: string;
  geminiStatus: string;
  isSetUpComplete: boolean;
  enableVoice: boolean;
  enableNavigation: boolean;
  pages: KnowledgePage[];
  knowledgeBase?: DashboardKnowledgeEntry[];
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