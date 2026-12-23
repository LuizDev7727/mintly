import type { PostDraft } from "./create-posts-types";

export function createEmptyPost(): PostDraft {
  return {
    id: crypto.randomUUID(),
    title: "",
    caption: "",
    folderId: null,
    link: "",
    scheduleDate: null,
    scheduleTime: "18:00",
    files: [],
    selectedFileId: null,
    networks: { YOUTUBE: false, TIKTOK: false, INSTAGRAM: false },
    instagram: { allowComments: true },
    tiktok: {
      visibility: null,
      allowComment: false,
      allowDuet: false,
      allowStitch: false,
      discloseContent: false,
      yourBrand: false,
      brandedContent: false,
    },
    youtube: { visibility: "public", allowComments: true },
    ai: { generateThumbnail: false, generateShorts: false },
  };
}
