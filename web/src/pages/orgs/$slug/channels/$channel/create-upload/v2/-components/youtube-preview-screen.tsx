import { EllipsisVertical, MessageCircle, Search, Share2, ThumbsDown, ThumbsUp } from "lucide-react";
import { PreviewAvatar } from "./preview-avatar";
import { PreviewMedia } from "./preview-media";
import type { PreviewScreenProps } from "./preview-screen-props";
import { PreviewStatusBar } from "./preview-status-bar";

const RAIL = [
  { icon: ThumbsUp, label: "12K" },
  { icon: ThumbsDown, label: "Dislike" },
  { icon: MessageCircle, label: "214" },
  { icon: Share2, label: "Share" },
];

export function YoutubePreviewScreen({ post, file, handle, avatarUrl }: PreviewScreenProps) {
  return (
    <div className="relative size-full bg-black text-white">
      <PreviewMedia file={file} className="absolute inset-0 size-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
      <PreviewStatusBar />

      <div className="absolute inset-x-0 top-14 flex items-center justify-between px-4">
        <span className="text-lg font-semibold">Shorts</span>
        <span className="flex items-center gap-4">
          <Search className="size-5" />
          <EllipsisVertical className="size-5" />
        </span>
      </div>

      <div className="absolute right-3 bottom-24 flex flex-col items-center gap-4">
        {RAIL.map(({ icon: Icon, label }) => (
          <span key={label} className="flex flex-col items-center gap-0.5 text-xs font-medium">
            <Icon className="size-7" />
            {label}
          </span>
        ))}
      </div>

      <div className="absolute right-16 bottom-24 left-4 space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <PreviewAvatar name={handle} avatarUrl={avatarUrl} className="size-7" />
          <span className="font-semibold">@{handle}</span>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-black">
            Subscribe
          </span>
        </div>
        {post.title && <p className="line-clamp-2">{post.title}</p>}
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black px-4 pt-3 pb-7 text-[11px]">
        <span>Home</span>
        <span className="font-semibold">Shorts</span>
        <span className="h-7 w-11 rounded-full bg-white" />
        <span>Subscriptions</span>
        <span>You</span>
      </div>
    </div>
  );
}
