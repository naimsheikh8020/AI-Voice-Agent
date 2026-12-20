import api from "../lib/axios";
export interface AssistantPageInput {
  name: string;
  path: string;
  keywords: string[];
}

export interface AssistantSettingsInput {
  assistantName: string;
  businessName: string;
  businessType: string;
  businessDescription: string;
  tone: "friendly" | "professional" | "sales";
  theme: "light" | "dark" | "glass" | "neon";
  enableVoice: boolean;
  enableNavigation: boolean;
  geminiApiKey?: string;
   pages: AssistantPageInput[];  
}

interface SaveAssistantResponse {
  success: boolean;
  message: string;
}

export const assistantApi = {
  save: async (settings: AssistantSettingsInput) => {
    const response = await api.post<SaveAssistantResponse>(
      "/user/save-assistant",
      settings
    );
    return response.data;
  },
};
