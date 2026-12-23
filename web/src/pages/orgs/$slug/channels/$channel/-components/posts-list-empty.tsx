import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { useQueryState } from "nuqs";
import { FolderEmptyIllustration } from "./folder-empty-illustration";
import { PostsEmptyIllustration } from "./posts-empty-illustration";

export function PostsListEmpty() {
  const [currentFolderName] = useQueryState("folder_name");
  const [titleFilter] = useQueryState("title_filter");

  const isRootFolder = currentFolderName === null;

  return (
    <Empty className="h-full">
      <EmptyHeader>
        <EmptyMedia>
          {isRootFolder ? (
            <PostsEmptyIllustration />
          ) : (
            <FolderEmptyIllustration />
          )}
        </EmptyMedia>
        {isRootFolder ? (
          <EmptyTitle className="text-sm">No posts yet</EmptyTitle>
        ) : (
          <EmptyTitle className="text-sm">This folder is empty</EmptyTitle>
        )}
        {isRootFolder && (
          <EmptyDescription className="text-xs">
            This channel doesn&apos;t have any posts yet
            {titleFilter && ` matching "${titleFilter}"`}.
          </EmptyDescription>
        )}
        {!isRootFolder && (
          <EmptyDescription className="text-xs">
            No posts found in{" "}
            <span className="font-semibold">{currentFolderName}</span>
            {titleFilter && ` matching "${titleFilter}"`}.
          </EmptyDescription>
        )}
      </EmptyHeader>
    </Empty>
  );
}
