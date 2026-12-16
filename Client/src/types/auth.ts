export interface User {
  id: string;
  name: string;
  email: string;
  plan: "free" | "pro";
  isSetUpComplete: boolean;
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