import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { assistantApi, type PopupDesign } from "../../api/assistant.api";
import { getAuthErrorMessage } from "../../lib/authError";
import { queryKeys } from "../../lib/queryKeys";
import type { User } from "../../types/auth";

export const DEFAULT_POPUP_DESIGN: PopupDesign = {
  background: "#18181c",
  text: "#f4f4f5",
  border: "#2a2a31",
  accent: "#ec4899",
  radius: 18,
  greeting: "",
};

export const POPUP_PRESETS: {
  name: string;
  design: Omit<PopupDesign, "greeting">;
}[] = [
  {
    name: "Dark",
    design: {
      background: "#18181c",
      text: "#f4f4f5",
      border: "#2a2a31",
      accent: "#ec4899",
      radius: 18,
    },
  },
  {
    name: "Light",
    design: {
      background: "#ffffff",
      text: "#111827",
      border: "#e5e7eb",
      accent: "#2563eb",
      radius: 18,
    },
  },
  {
    name: "Emerald",
    design: {
      background: "#0f2f24",
      text: "#ecfdf5",
      border: "#1c4a38",
      accent: "#10b981",
      radius: 18,
    },
  },
];

export function usePopupDesign(user: User) {
  const queryClient = useQueryClient();

  // Build the initial design from saved data (if any)
  const initialDesign: PopupDesign = {
    ...DEFAULT_POPUP_DESIGN,
    ...(user.popupDesign ?? {}),
    greeting:
      user.popupDesign?.greeting ||
      `Hi! I'm ${user.assistantName || "your assistant"}. How can I help you today?`,
  };

  const [design, setDesign] = useState<PopupDesign>(initialDesign);

  // If the user object updates (e.g. after save/refetch), sync the design
  useEffect(() => {
    setDesign({
      ...DEFAULT_POPUP_DESIGN,
      ...(user.popupDesign ?? {}),
      greeting:
        user.popupDesign?.greeting ||
        `Hi! I'm ${user.assistantName || "your assistant"}. How can I help you today?`,
    });
  }, [user.popupDesign, user.assistantName]);

  const update = <K extends keyof PopupDesign>(key: K, value: PopupDesign[K]) =>
    setDesign((d) => ({ ...d, [key]: value }));

  const applyPreset = (preset: (typeof POPUP_PRESETS)[number]) =>
    setDesign((d) => ({ ...d, ...preset.design }));

  const reset = () =>
    setDesign({
      ...DEFAULT_POPUP_DESIGN,
      greeting: `Hi! I'm ${user.assistantName || "your assistant"}. How can I help you today?`,
    });

  const save = useMutation({
    mutationFn: assistantApi.savePopupDesign,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.auth.me });
    },
  });

  return {
    design,
    update,
    applyPreset,
    reset,
    save,
    isSaving: save.isPending,
    isSaved: save.isSuccess,
    error: save.isError ? getAuthErrorMessage(save.error) : null,
  };
}