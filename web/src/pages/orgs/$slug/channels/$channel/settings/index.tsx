import { getChannelHttp } from "@/http/channel/get-channel.http";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, useParams } from "@tanstack/react-router";
import { Suspense } from "react";
import { ChannelSettingsForm } from "./-components/channel-settings-form";
import { ChannelSettingsLoading } from "./-components/channel-settings-loading";

export const Route = createFileRoute("/orgs/$slug/channels/$channel/settings/")(
  {
    head: () => ({
      meta: [
        { title: "Channel Settings | Mintly" },
        { name: "description", content: "Manage your channel settings." },
      ],
    }),
    component: ChannelSettingsPage,
  },
);

function ChannelSettingsPage() {
  return (
    <div className="mx-auto flex w-full max-w-160 flex-1 flex-col gap-6 pt-2">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Channel</h1>
        <p className="text-sm text-muted-foreground">
          Manage the name, avatar and description of this channel.
        </p>
      </div>

      <Suspense fallback={<ChannelSettingsLoading />}>
        <ChannelSettingsContent />
      </Suspense>
    </div>
  );
}

function ChannelSettingsContent() {
  const { slug, channel: channelId } = useParams({
    from: "/orgs/$slug/channels/$channel",
  });

  const { data: channel } = useSuspenseQuery({
    queryKey: ["channel", channelId],
    queryFn: () => getChannelHttp({ orgSlug: slug, channelId }),
  });

  return (
    <ChannelSettingsForm
      key={channel.id}
      id={channel.id}
      name={channel.name}
      description={channel.description}
    />
  );
}
