import { Android } from "@/components/ui/android";
import { Iphone } from "@/components/ui/iphone";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Integration } from "@/types/integration";
import { Smartphone } from "lucide-react";
import { useState } from "react";
import {
  NETWORK_LABEL,
  type NetworkProvider,
  type PostDraft,
} from "./create-posts-types";
import { InstagramPreviewScreen } from "./instagram-preview-screen";
import { TiktokPreviewScreen } from "./tiktok-preview-screen";
import { YoutubePreviewScreen } from "./youtube-preview-screen";

type Device = "iphone" | "android";

type PostPreviewPanelProps = {
  post: PostDraft;
  activeNetwork: NetworkProvider;
  integration: Integration | undefined;
};

const NETWORK_CONTEXT: Record<NetworkProvider, string> = {
  INSTAGRAM: "Feed",
  TIKTOK: "For You",
  YOUTUBE: "Shorts",
};

export function PostPreviewPanel({
  post,
  activeNetwork,
  integration,
}: PostPreviewPanelProps) {
  const [device, setDevice] = useState<Device>("iphone");

  const file =
    post.files.find((item) => item.id === post.selectedFileId) ??
    post.files[0] ??
    null;

  const screenProps = {
    post,
    file,
    handle: integration?.name.replace(/^@/, "") ?? "yourchannel",
    avatarUrl: integration?.avatarUrl ?? null,
  };

  const screen =
    activeNetwork === "INSTAGRAM" ? (
      <InstagramPreviewScreen {...screenProps} />
    ) : activeNetwork === "TIKTOK" ? (
      <TiktokPreviewScreen {...screenProps} />
    ) : (
      <YoutubePreviewScreen {...screenProps} />
    );

  const slide = Math.max(post.files.findIndex((item) => item.id === file?.id), 0) + 1;
  const context =
    activeNetwork === "INSTAGRAM" && post.files.length > 1
      ? `carousel · slide ${slide} of ${post.files.length}`
      : NETWORK_CONTEXT[activeNetwork];

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Content preview</h2>
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          value={device}
          onValueChange={(value) => value && setDevice(value as Device)}
          className="rounded-full"
        >
          <ToggleGroupItem value="iphone" className="gap-1.5 rounded-full px-3">
            <Smartphone className="size-3.5" />
            iPhone
          </ToggleGroupItem>
          <ToggleGroupItem value="android" className="gap-1.5 rounded-full px-3">
            <Smartphone className="size-3.5" />
            Android
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="flex flex-1 items-center justify-center">
        {device === "iphone" ? (
          <Iphone className="max-w-80" aria-label={`${NETWORK_LABEL[activeNetwork]} preview`}>
            {screen}
          </Iphone>
        ) : (
          <Android width={310} aria-label={`${NETWORK_LABEL[activeNetwork]} preview`}>
            {screen}
          </Android>
        )}
      </div>

      <p className="text-center text-xs text-muted-foreground">
        {NETWORK_LABEL[activeNetwork]} · {context}
      </p>
    </div>
  );
}
