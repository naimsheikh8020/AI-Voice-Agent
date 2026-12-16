import type { LucideIcon } from "lucide-react";

import type { User } from "./auth";

export type DashboardUser = User;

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
