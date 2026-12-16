
import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { queryKeys } from "../../lib/queryKeys";
import { authApi } from "../../api/auth.api";
import type { MeResponse } from "../../types/auth";
import { useAuthStore } from "../../store/auth.store";

export function useCurrentUser(): UseQueryResult<MeResponse> {
  const isLoggingOut = useAuthStore((state) => state.isLoggingOut);

  return useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: authApi.me,
    enabled: !isLoggingOut,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}
