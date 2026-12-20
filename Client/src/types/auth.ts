import type { PopupDesign } from "../api/assistant.api";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  plan: "free" | "pro";
  isSetUpComplete: boolean;
}

export interface KnowledgePage {
  name: string;
  path: string;
  keywords: string[];
}
export interface KnowledgeEntry {
  _id: string;
  title: string;
  content: string;
  sourceUrl?: string;
  sourceType?: string;
  keywords?: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  assistantName: string;
  businessName: string;
  businessType?: string;
  businessDescription?: string;
  tone?: "friendly" | "professional" | "sales";
  theme?: "light" | "dark" | "glass" | "neon";
  enableVoice: boolean;
  enableNavigation: boolean;
  pages: KnowledgePage[];
  geminiStatus: string;
  isSetUpComplete: boolean;
  totalMessages?: number;
  requestLimit?: number;
  plan?: string;
  knowledgeBase?: any[];
  popupDesign?: PopupDesign;
}


export interface AuthResponse {
  success: boolean;
  user: AuthUser;
}

export interface MeResponse {
  success: boolean;
  user: User;
}

export interface MessageResponse {
  success: boolean;
  message: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface ForgotPasswordInput {
  email: string;
}

export interface ResetPasswordInput {
  email: string;
  otp: string;
  newPassword: string;
}