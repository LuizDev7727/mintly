import { Bookmark, Heart, MessageCircle, Music, Send } from "lucide-react";
import { PreviewAvatar } from "./preview-avatar";
import { PreviewMedia } from "./preview-media";
import type { PreviewScreenProps } from "./preview-screen-props";
import { PreviewStatusBar } from "./preview-status-bar";

const RAIL_COUNTS = [
  { icon: Heart, count: "48.2K" },
  { icon: MessageCircle, count: "1,023" },
  { icon: Bookmark, count: "5,310" },
  { icon: Send, count: "2,119" },
];

export function TiktokPreviewScreen({ post, file, handle, avatarUrl }: PreviewScreenProps) {
  const caption = post.caption || post.title;

  return (
    <div className="relative size-full bg-black text-white">
      <PreviewMedia file={file} className="absolute inset-0 size-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
      <PreviewStatusBar />

      <div className="absolute inset-x-0 top-14 flex justify-center gap-5 text-[15px]">
        <span className="text-white/70">Following</span>
        <span className="border-b-2 border-white pb-1 font-semibold">For You</span>
      </div>

      <div className="absolute right-3 bottom-24 flex flex-col items-center gap-4">
        <PreviewAvatar
          name={handle}
          avatarUrl={avatarUrl}
          className="size-11 border-2 border-white"
        />
        {RAIL_COUNTS.map(({ icon: Icon, count }) => (
          <span key={count} className="flex flex-col items-center gap-0.5 text-xs font-medium">
            <Icon className="size-7 fill-current" />
            {count}
          </span>
        ))}
      </div>

      <div className="absolute right-16 bottom-24 left-4 space-y-1.5 text-sm">
        <p className="font-semibold">@{handle}</p>
        {caption && <p className="line-clamp-3">{caption}</p>}
        <p className="flex items-center gap-1.5 text-xs">
          <Music className="size-3.5" />
          Original sound
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black px-5 pt-3 pb-7 text-xs">
        <span className="font-semibold">Home</span>
        <span className="text-white/70">Friends</span>
        <span className="h-7 w-11 rounded-lg bg-white" />
        <span className="text-white/70">Inbox</span>
        <span className="text-white/70">Profile</span>
      </div>
    </div>
  );
}
