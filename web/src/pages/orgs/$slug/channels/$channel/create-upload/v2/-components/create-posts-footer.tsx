import { Button } from "@/components/ui/button";
import { formatBytes } from "@/utils/format-bytes";
import { Eye } from "lucide-react";
import type { PostDraft } from "./create-posts-types";

type CreatePostsFooterProps = {
  posts: PostDraft[];
  onPreview: () => void;
  onSaveDraft: () => void;
  onSchedule: () => void;
};

export function CreatePostsFooter({
  posts,
  onPreview,
  onSaveDraft,
  onSchedule,
}: CreatePostsFooterProps) {
  const filesCount = posts.reduce((total, post) => total + post.files.length, 0);
  const totalSize = posts.reduce(
    (total, post) => total + post.files.reduce((sum, file) => sum + file.size, 0),
    0,
  );
  const postsLabel = `${posts.length} ${posts.length === 1 ? "post" : "posts"}`;

  return (
    <footer className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
      <p className="text-xs text-muted-foreground">
        {postsLabel} · {filesCount} {filesCount === 1 ? "file" : "files"} ·{" "}
        {formatBytes(totalSize)} will be added to your storage
      </p>
      <div className="flex items-center gap-2">
        <Button type="button" variant="outline" className="xl:hidden" onClick={onPreview}>
          <Eye />
          Preview
        </Button>
        <Button type="button" variant="outline" onClick={onSaveDraft}>
          Save draft
        </Button>
        <Button type="button" onClick={onSchedule}>
          Schedule {postsLabel}
        </Button>
      </div>
    </footer>
  );
}
