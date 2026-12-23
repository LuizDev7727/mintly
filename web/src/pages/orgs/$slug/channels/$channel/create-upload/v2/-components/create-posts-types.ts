import type { Integration } from "@/types/integration";

export type NetworkProvider = Integration["provider"];

export const NETWORK_PROVIDERS: NetworkProvider[] = [
  "YOUTUBE",
  "TIKTOK",
  "INSTAGRAM",
];

export type PostFile = {
  id: string;
  name: string;
  size: number;
  kind: "video" | "image";
  duration: number | null;
  width: number | null;
  height: number | null;
  previewUrl: string;
};

export type TikTokVisibility = "public" | "friends" | "private";
export type YouTubeVisibility = "public" | "unlisted" | "private";

export type PostDraft = {
  id: string;
  title: string;
  caption: string;
  folderId: string | null;
  link: string;
  scheduleDate: Date | null;
  scheduleTime: string;
  files: PostFile[];
  selectedFileId: string | null;
  networks: Record<NetworkProvider, boolean>;
  instagram: { allowComments: boolean };
  tiktok: {
    visibility: TikTokVisibility | null;
    allowComment: boolean;
    allowDuet: boolean;
    allowStitch: boolean;
    discloseContent: boolean;
    yourBrand: boolean;
    brandedContent: boolean;
  };
  youtube: { visibility: YouTubeVisibility; allowComments: boolean };
  ai: { generateThumbnail: boolean; generateShorts: boolean };
};

export type PostDraftPatch = Partial<Omit<PostDraft, "id" | "files">>;

export const CAPTION_LIMIT: Record<NetworkProvider, number> = {
  YOUTUBE: 5000,
  TIKTOK: 2200,
  INSTAGRAM: 2200,
};

export const TITLE_LIMIT_YOUTUBE = 100;

export const NETWORK_LABEL: Record<NetworkProvider, string> = {
  YOUTUBE: "YouTube",
  TIKTOK: "TikTok",
  INSTAGRAM: "Instagram",
};
