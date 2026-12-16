import { isAxiosError } from "axios";

export function getAuthErrorMessage(err: unknown): string {
  if (isAxiosError(err)) {
    const data = err.response?.data as { message?: string } | undefined;
    return data?.message ?? "Something went wrong";
  }
  return "Something went wrong";
}