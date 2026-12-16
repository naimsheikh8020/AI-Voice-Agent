import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import type { ForgotPasswordInput, MessageResponse } from "../../types/auth";
import { authApi } from "../../api/auth.api";


export function useForgotPassword(): UseMutationResult<
  MessageResponse,
  Error,
  ForgotPasswordInput
> {
  return useMutation({ mutationFn: authApi.forgotPassword });
}