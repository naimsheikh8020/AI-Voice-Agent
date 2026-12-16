
import api, { setLoggingOut } from "../lib/axios";

import type {
  AuthResponse,
  ForgotPasswordInput,
  LoginInput,
  MeResponse,
  MessageResponse,
  RegisterInput,
  ResetPasswordInput,
} from "../types/auth";

export const authApi = {
  login: async (data: LoginInput) => {
    setLoggingOut(false);

    const response = await api.post<AuthResponse>("/auth/login", data);
    return response.data;
  },

  register: async (data: RegisterInput) => {
    setLoggingOut(false);

    const response = await api.post<AuthResponse>("/auth/register", data);
    return response.data;
  },

  logout: async () => {
    setLoggingOut(true);

    const response = await api.post<MessageResponse>("/auth/logout");
    return response.data;
  },

  me: () =>
    api.get<MeResponse>("/auth/me").then((response) => response.data),

  forgotPassword: (data: ForgotPasswordInput) =>
    api
      .post<MessageResponse>("/auth/forgot-password", data)
      .then((response) => response.data),

  resetPassword: (data: ResetPasswordInput) =>
    api
      .post<MessageResponse>("/auth/reset-password", data)
      .then((response) => response.data),
};
