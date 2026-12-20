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

export interface KnowledgeEntry {
  _id: string;
  title: string;
  content: string;
  sourceUrl?: string;
  sourceType?: string;
  keywords?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface ScrapePreview {
  title: string;
  content: string;
  sourceUrl: string;
  sourceType: string;
  scraper?: string;
}

export interface PopupDesign {
  background: string;
  text: string;
  border: string;
  accent: string;
  radius: number;
  greeting: string;
}

interface SaveAssistantResponse {
  success: boolean;
  message: string;
}

interface KnowledgeResponse {
  success: boolean;
  message: string;
  knowledgeBase: KnowledgeEntry[];
}

interface PreviewResponse {
  success: boolean;
  message: string;
  preview: ScrapePreview;
}

interface SavePopupDesignResponse {
  success: boolean;
  message: string;
  popupDesign: PopupDesign;
}

export const assistantApi = {
  save: async (settings: AssistantSettingsInput) => {
    const response = await api.post<SaveAssistantResponse>(
      "/user/save-assistant",
      settings
    );
    return response.data;
  },

  previewScrape: async (url: string) => {
    const response = await api.post<PreviewResponse>(
      "/user/knowledge/preview",
      { url }
    );
    return response.data;
  },

  saveScrapedKnowledge: async (input: {
    title: string;
    content: string;
    sourceUrl?: string;
    sourceType?: string;
    keywords?: string[];
  }) => {
    const response = await api.post<KnowledgeResponse>(
      "/user/knowledge/save",
      input
    );
    return response.data;
  },

  saveManualKnowledge: async (input: {
    title: string;
    content: string;
    keywords?: string[];
  }) => {
    const response = await api.post<KnowledgeResponse>(
      "/user/knowledge/manual",
      input
    );
    return response.data;
  },

  updateKnowledge: async (
    id: string,
    input: {
      title?: string;
      content?: string;
      sourceUrl?: string;
      sourceType?: string;
      keywords?: string[];
    }
  ) => {
    const response = await api.patch<KnowledgeResponse>(
      `/user/knowledge/${id}`,
      input
    );
    return response.data;
  },

  deleteKnowledge: async (id: string) => {
    const response = await api.delete<KnowledgeResponse>(
      `/user/knowledge/${id}`
    );
    return response.data;
  },

  savePopupDesign: async (input: PopupDesign) => {
    const response = await api.put<SavePopupDesignResponse>(
      "/user/popup-design",
      input
    );
    return response.data;
  },
};