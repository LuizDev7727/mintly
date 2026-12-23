import { Button } from "@/components/ui/button";
import type { PostDraft } from "./create-posts-types";
import { PostListItem } from "./post-list-item";

type PostsPanelProps = {
  posts: PostDraft[];
  selectedPostId: string;
  onSelect: (postId: string) => void;
  onRemove: (postId: string) => void;
  onAdd: () => void;
};

export function PostsPanel({
  posts,
  selectedPostId,
  onSelect,
  onRemove,
  onAdd,
}: PostsPanelProps) {
  return (
    <section className="space-y-3">
      <header className="flex items-center justify-between">
        <h2 className="flex items-baseline gap-2 text-base font-semibold">
          Posts
          <span className="text-xs font-normal text-muted-foreground">
            {posts.length}
          </span>
        </h2>
        <Button type="button" variant="outline" size="sm" onClick={onAdd}>
          New post
        </Button>
      </header>

      <ul className="max-h-60 overflow-y-auto rounded-xl border">
        {posts.map((post) => (
          <PostListItem
            key={post.id}
            post={post}
            isSelected={post.id === selectedPostId}
            onSelect={() => onSelect(post.id)}
            onRemove={() => onRemove(post.id)}
          />
        ))}
      </ul>
    </section>
  );
}
