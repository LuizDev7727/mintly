import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import type { PostDraft } from "./create-posts-types";
import {
  formatPostSchedule,
  getPostNetworkNames,
  getPostProblem,
} from "./describe-post-networks";

type PostListItemProps = {
  post: PostDraft;
  isSelected: boolean;
  onSelect: () => void;
  onRemove: () => void;
};

export function PostListItem({
  post,
  isSelected,
  onSelect,
  onRemove,
}: PostListItemProps) {
  const cover = post.files[0];
  // Só aponta o problema quando o post já tem arquivo: um post vazio ainda está no começo.
  const problem = post.files.length > 0 ? getPostProblem(post) : null;
  const hasProblem = problem !== null;
  const subtitle = [getPostNetworkNames(post).join(", "), formatPostSchedule(post)]
    .filter(Boolean)
    .join(" · ");

  return (
    <li
      data-selected={isSelected}
      data-problem={hasProblem}
      className="relative flex items-center gap-3 border-b px-3 py-2.5 before:absolute before:inset-y-0 before:left-0 before:w-0.5 last:border-b-0 data-[problem=true]:before:bg-destructive data-[selected=true]:bg-muted/40 data-[selected=true]:before:bg-foreground"
    >
      <button
        type="button"
        onClick={onSelect}
        className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left"
      >
        <span className="relative size-10 shrink-0">
          <span className="block size-10 overflow-hidden rounded-lg bg-muted">
            {cover &&
              (cover.kind === "image" ? (
                <img src={cover.previewUrl} alt="" className="size-full object-cover" />
              ) : (
                <video src={cover.previewUrl} muted className="size-full object-cover" />
              ))}
          </span>
          {post.files.length > 0 && (
            <span className="absolute -right-1 -bottom-1 flex size-4.5 items-center justify-center rounded-full border border-background bg-foreground text-[10px] font-semibold text-background">
              {post.files.length}
            </span>
          )}
        </span>

        <span className="min-w-0">
          <span className="block truncate text-sm font-medium">
            {post.title.trim() || "Untitled post"}
          </span>
          <span
            data-problem={hasProblem}
            className="block truncate text-xs text-muted-foreground data-[problem=true]:text-destructive"
          >
            {problem ?? (subtitle || "No network or schedule yet")}
          </span>
        </span>
      </button>

      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        className="shrink-0 text-muted-foreground"
        onClick={onRemove}
      >
        <Trash2 />
        <span className="sr-only">Remove post</span>
      </Button>
    </li>
  );
}
