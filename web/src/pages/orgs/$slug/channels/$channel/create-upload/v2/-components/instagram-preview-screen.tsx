import dayjs from "dayjs";
import { Bookmark, Heart, House, MessageCircle, Search, Send, SquarePlay, SquarePlus, User } from "lucide-react";
import { PreviewAvatar } from "./preview-avatar";
import { PreviewMedia } from "./preview-media";
import type { PreviewScreenProps } from "./preview-screen-props";
import { PreviewStatusBar } from "./preview-status-bar";

export function InstagramPreviewScreen({ post, file, handle, avatarUrl }: PreviewScreenProps) {
  const caption = post.caption || post.title;
  const slide = Math.max(post.files.findIndex((item) => item.id === file?.id), 0) + 1;

  return (
    <div className="relative flex size-full flex-col bg-black pt-12 text-white">
      <PreviewStatusBar />

      <div className="flex items-center gap-2 px-3 py-2.5">
        <PreviewAvatar name={handle} avatarUrl={avatarUrl} className="size-8" />
        <span className="text-sm font-semibold">{handle}</span>
      </div>

      <div className="relative aspect-[4/5] w-full shrink-0 bg-neutral-900">
        <PreviewMedia file={file} className="absolute inset-0 size-full" />
        {post.files.length > 1 && (
          <span className="absolute top-3 right-3 rounded-full bg-black/60 px-2 py-0.5 text-xs font-medium">
            {slide}/{post.files.length}
          </span>
        )}
      </div>

      <div className="flex items-center gap-4 px-3 pt-3">
        <Heart className="size-6" />
        <MessageCircle className="size-6" />
        <Send className="size-6" />
        <Bookmark className="ml-auto size-6" />
      </div>

      <div className="space-y-1 px-3 pt-2 text-[13px]">
        <p className="font-semibold">1,284 likes</p>
        {caption && (
          <p className="line-clamp-3">
            <span className="font-semibold">{handle}</span> {caption}
          </p>
        )}
        {post.scheduleDate && (
          <p className="text-xs text-neutral-400">
            Scheduled for {dayjs(post.scheduleDate).format("MMM D")}
          </p>
        )}
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-neutral-800 px-6 py-3 pb-7">
        <House className="size-6" />
        <Search className="size-6" />
        <SquarePlus className="size-6" />
        <SquarePlay className="size-6" />
        <User className="size-6" />
      </div>
    </div>
  );
}
