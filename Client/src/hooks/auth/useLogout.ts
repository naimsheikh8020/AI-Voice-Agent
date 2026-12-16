
import {
  useMutation,
  useQueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";

import { useNavigate } from "react-router-dom";
import type { MessageResponse } from "../../types/auth";
import { useAuthStore } from "../../store/auth.store";
import { authApi } from "../../api/auth.api";
import { queryKeys } from "../../lib/queryKeys";

export function useLogout(): UseMutationResult<MessageResponse, Error, void> {
  const clearUser = useAuthStore((s) => s.clearUser);
  const setLoggingOut = useAuthStore((s) => s.setLoggingOut);

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.logout,

    onMutate: () => {
      setLoggingOut(true);
    },

    onSettled: () => {
      clearUser();

      queryClient.removeQueries({
        queryKey: queryKeys.auth.me,
      });

      navigate("/login", { replace: true });
    },
  });
}
