import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import type { MessageResponse, ResetPasswordInput } from "../../types/auth";
import { authApi } from "../../api/auth.api";


export function useResetPassword(): UseMutationResult<
  MessageResponse,
  Error,
  ResetPasswordInput
> {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: authApi.resetPassword,
    onSuccess: () => navigate("/login"),
  });
}