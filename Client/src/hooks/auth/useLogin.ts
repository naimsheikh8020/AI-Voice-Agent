import {
  useMutation,
  useQueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import type { AuthResponse, LoginInput } from "../../types/auth";
import { useAuthStore } from "../../store/auth.store";
import { authApi } from "../../api/auth.api";
import { queryKeys } from "../../lib/queryKeys";


export function useLogin(): UseMutationResult<AuthResponse, Error, LoginInput> {
  const setUser = useAuthStore((s) => s.setUser);
  const setLoggingOut = useAuthStore((s) => s.setLoggingOut);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      setLoggingOut(false);
      setUser(data.user);
      queryClient.removeQueries({ queryKey: queryKeys.auth.me });
      navigate("/dashboard");
    },
  });
}