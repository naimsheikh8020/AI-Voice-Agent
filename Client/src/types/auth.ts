export interface User {
  _id: string;
  name: string;
  email: string;

  assistantName: string;
  businessName: string;
  businessType: string;
  businessDescription: string;

  tone: string;
  theme: string;

  enableVoice: boolean;
  enableNavigation: boolean;

  geminiStatus: string;

  totalMessages: number;
  plan: "free" | "pro";
  requestLimit: number;
  proExpiresAt: string | null;

  isSetUpComplete: boolean;
  pages: string[];

  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  success: boolean;
  user: User;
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