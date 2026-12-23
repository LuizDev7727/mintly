import type { PostDraft, PostFile } from "./create-posts-types";

export type PreviewScreenProps = {
  post: PostDraft;
  file: PostFile | null;
  handle: string;
  avatarUrl: string | null;
};
