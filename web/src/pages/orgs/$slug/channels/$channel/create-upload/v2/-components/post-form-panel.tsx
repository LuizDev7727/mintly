import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { getFoldersTreeHttp } from "@/http/folder/get-folders-tree.http";
import type { Integration } from "@/types/integration";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "@tanstack/react-router";
import dayjs from "dayjs";
import { Folder } from "lucide-react";
import { AiOptions } from "./ai-options";
import { AlsoPostTo } from "./also-post-to";
import {
  CAPTION_LIMIT,
  NETWORK_LABEL,
  TITLE_LIMIT_YOUTUBE,
  type NetworkProvider,
  type PostDraft,
  type PostDraftPatch,
} from "./create-posts-types";
import { InstagramSettings } from "./instagram-settings";
import { NetworkNotConnected } from "./network-not-connected";
import { ScheduleFields } from "./schedule-fields";
import { TiktokSettings } from "./tiktok-settings";
import { YoutubeSettings } from "./youtube-settings";

type PostFormPanelProps = {
  post: PostDraft;
  activeNetwork: NetworkProvider;
  integrations: Integration[];
  onChange: (patch: PostDraftPatch) => void;
  onToggleNetwork: (provider: NetworkProvider, enabled: boolean) => void;
};

const ROOT_FOLDER = "root";

function isValidHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function PostFormPanel({
  post,
  activeNetwork,
  integrations,
  onChange,
  onToggleNetwork,
}: PostFormPanelProps) {
  const { slug: orgSlug, channel: channelId } = useParams({
    from: "/orgs/$slug/channels/$channel",
  });

  const { data: foldersData } = useQuery({
    queryKey: ["folders", orgSlug, channelId],
    queryFn: () => getFoldersTreeHttp({ orgSlug, channelId }),
  });
  const folders = foldersData?.folders ?? [];

  const integration = integrations.find((item) => item.provider === activeNetwork);
  const isYoutube = activeNetwork === "YOUTUBE";
  const captionLimit = CAPTION_LIMIT[activeNetwork];

  const hasVideo = post.files.some((file) => file.kind === "video");
  const hasImage = post.files.some((file) => file.kind === "image");

  const link = post.link.trim();
  const linkError =
    link.length > 0 && !isValidHttpUrl(link)
      ? "The link must be a valid http(s) URL."
      : null;

  const isCaptionOverLimit = post.caption.length > captionLimit;

  const scheduledAt = post.scheduleDate
    ? dayjs(`${dayjs(post.scheduleDate).format("YYYY-MM-DD")}T${post.scheduleTime}`)
    : null;
  const scheduleError =
    scheduledAt && scheduledAt.isBefore(dayjs())
      ? "The date cannot be in the past."
      : null;

  return (
    <div className="grid gap-x-6 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
      <div className="space-y-5">
        <div className="space-y-1.5">
          <label htmlFor="post-title" className="text-sm font-medium">
            Title
          </label>
          <Input
            id="post-title"
            value={post.title}
            maxLength={isYoutube ? TITLE_LIMIT_YOUTUBE : undefined}
            onChange={(event) => onChange({ title: event.target.value })}
          />
          {isYoutube && (
            <p className="text-xs text-muted-foreground">
              {post.title.length} / {TITLE_LIMIT_YOUTUBE} characters
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="post-caption" className="text-sm font-medium">
            {isYoutube ? "Description" : "Caption"}
          </label>
          <Textarea
            id="post-caption"
            value={post.caption}
            aria-invalid={isCaptionOverLimit}
            className="min-h-40 resize-none"
            onChange={(event) => onChange({ caption: event.target.value })}
          />
          <p
            data-invalid={isCaptionOverLimit}
            className="text-xs text-muted-foreground data-[invalid=true]:text-destructive"
          >
            {post.caption.length.toLocaleString("en-US")} /{" "}
            {captionLimit.toLocaleString("en-US")} characters
            {isCaptionOverLimit &&
              `. Shorten it to post on ${NETWORK_LABEL[activeNetwork]}.`}
          </p>
        </div>

        <div className="space-y-1.5">
          <p className="text-sm font-medium">Folder</p>
          <Select
            value={post.folderId ?? ROOT_FOLDER}
            onValueChange={(value) =>
              onChange({ folderId: value === ROOT_FOLDER ? null : value })
            }
          >
            <SelectTrigger className="w-full">
              <Folder className="size-4 text-muted-foreground" />
              <span className="mr-auto">
                <SelectValue />
              </span>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ROOT_FOLDER}>No folder</SelectItem>
              {folders.map((folder) => (
                <SelectItem key={folder.id} value={folder.id}>
                  <span style={{ paddingLeft: folder.depth * 12 }}>{folder.title}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="post-link" className="text-sm font-medium">
            Link
          </label>
          <Input
            id="post-link"
            placeholder="https://example.com"
            value={post.link}
            aria-invalid={linkError !== null}
            onChange={(event) => onChange({ link: event.target.value })}
          />
          <p
            data-invalid={linkError !== null}
            className="text-xs text-muted-foreground data-[invalid=true]:text-destructive"
          >
            {linkError ?? "Optional. Added to the start of the description."}
          </p>
        </div>

        <AlsoPostTo
          activeNetwork={activeNetwork}
          integrations={integrations}
          networks={post.networks}
          hasVideo={hasVideo}
          hasImage={hasImage}
          onToggle={onToggleNetwork}
        />
      </div>

      <div className="space-y-5">
        <ScheduleFields
          date={post.scheduleDate}
          time={post.scheduleTime}
          error={scheduleError}
          onDateChange={(scheduleDate) => onChange({ scheduleDate })}
          onTimeChange={(scheduleTime) => onChange({ scheduleTime })}
        />

        {integration ? (
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold">
                {NETWORK_LABEL[activeNetwork]} settings
              </h3>
              <p className="truncate text-xs text-muted-foreground">
                Posting to <span className="text-foreground">{integration.name}</span>
              </p>
            </div>

            {activeNetwork === "INSTAGRAM" && (
              <InstagramSettings
                settings={post.instagram}
                onChange={(instagram) => onChange({ instagram })}
              />
            )}
            {activeNetwork === "TIKTOK" && (
              <TiktokSettings
                settings={post.tiktok}
                onChange={(tiktok) => onChange({ tiktok })}
              />
            )}
            {activeNetwork === "YOUTUBE" && (
              <YoutubeSettings
                settings={post.youtube}
                onChange={(youtube) => onChange({ youtube })}
              />
            )}

            <AiOptions
              ai={post.ai}
              showShorts={!(activeNetwork === "TIKTOK" && post.tiktok.discloseContent)}
              onChange={(ai) => onChange({ ai })}
            />
          </section>
        ) : (
          <NetworkNotConnected provider={activeNetwork} />
        )}
      </div>
    </div>
  );
}
