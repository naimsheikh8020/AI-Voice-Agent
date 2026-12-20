import {
  Bot,
  FileText,
  LayoutDashboard,
  MessageSquareCode,
  Settings,
} from "lucide-react";
import type {
  DashboardNavigationItem,
  DashboardUser,
} from "../types/dashboard";

export const dashboardUser: DashboardUser = {
  name: "Naim",
  email: "naim@example.com",
  assistantName: "Trivexa AI",
  businessName: "Trivexa Labs",
  totalMessages: 1248,
  requestLimit: 2000,
  plan: "Pro",
  geminiStatus: "active",
  isSetUpComplete: true,
  enableVoice: true,
  enableNavigation: true,
  pages: [
    { name: "Home", path: "/", keywords: [] },
    { name: "About", path: "/about", keywords: [] },
    { name: "Services", path: "/services", keywords: [] },
  ],
};

export const dashboardNavigation: DashboardNavigationItem[] = [
  { name: "Overview", icon: LayoutDashboard, path: "/dashboard", end: true },
  { name: "AI Assistant", icon: Bot, path: "/dashboard/assistant" },
  {
    name: "Popup Design",
    icon: MessageSquareCode,
    path: "/dashboard/popup-design",
  },
  { name: "Knowledge Base", icon: FileText, path: "/dashboard/knowledge" },
  { name: "Settings", icon: Settings, path: "/dashboard/settings" },
];