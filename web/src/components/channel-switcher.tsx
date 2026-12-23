import { useState } from "react";
import { useNavigate, useParams } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ChevronsUpDown, CircleAlert, Plus } from "lucide-react";
import { getChannelsHttp } from "@/http/channel/get-channels.http";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { ChannelAvatar } from "./channel-avatar";
import { CreateChannelForm } from "./create-channel-form";

export function ChannelSwitcher() {
  const navigate = useNavigate();
  const { slug } = useParams({ from: "/orgs/$slug" });
  // Em rotas da organização (fora de um canal) não há canal selecionado.
  const { channel: channelId } = useParams({ strict: false });

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCreateChannelOpen, setIsCreateChannelOpen] = useState(false);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["channels", slug],
    queryFn: () => getChannelsHttp({ orgSlug: slug }),
  });

  const channels = data?.channels ?? [];
  const currentChannel = channels.find((channel) => channel.id === channelId);
  const hasChannels = channels.length > 0;

  function handleSelectChannel(selectedChannelId: string) {
    setIsMenuOpen(false);
    navigate({
      to: "/orgs/$slug/channels/$channel",
      params: { slug, channel: selectedChannelId },
    });
  }

  function handleOpenCreateChannel() {
    setIsMenuOpen(false);
    setIsCreateChannelOpen(true);
  }

  if (isLoading) {
    return (
      <div className="flex h-9 items-center gap-2 px-1.5">
        <Skeleton className="size-6 shrink-0 rounded-full" />
        <Skeleton className="h-3.5 w-24 group-data-[collapsible=icon]:hidden" />
      </div>
    );
  }

  return (
    <>
      <Popover open={isMenuOpen} onOpenChange={setIsMenuOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            data-empty={!currentChannel}
            className="flex h-9 w-full min-w-0 cursor-pointer items-center gap-2 rounded-lg px-1.5 text-left text-sm font-medium transition-colors hover:bg-sidebar-accent data-[empty=true]:text-muted-foreground data-[state=open]:bg-sidebar-accent group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
          >
            {currentChannel ? (
              <ChannelAvatar channelId={currentChannel.id} />
            ) : (
              <span
                aria-hidden="true"
                className="block size-6 shrink-0 rounded-full border border-dashed"
              />
            )}
            <span className="min-w-0 flex-1 truncate group-data-[collapsible=icon]:hidden">
              {currentChannel
                ? currentChannel.name
                : hasChannels
                  ? "Select a channel"
                  : "Create your first channel"}
            </span>
            <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground group-data-[collapsible=icon]:hidden" />
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-72 p-0">
          {isError ? (
            <div className="m-2 flex gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3">
              <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
              <div className="flex flex-col items-start gap-2">
                <div>
                  <p className="text-sm font-medium">
                    Couldn't load your channels
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Check your connection and try again.
                  </p>
                </div>
                <Button size="sm" variant="outline" onClick={() => refetch()}>
                  Try again
                </Button>
              </div>
            </div>
          ) : (
            <Command>
              <CommandInput placeholder="Search channels..." />
              <CommandList>
                <CommandEmpty>No channels found</CommandEmpty>
                <CommandGroup heading="Channels">
                  {channels.map((channel) => (
                    <CommandItem
                      key={channel.id}
                      value={channel.name}
                      keywords={[channel.id]}
                      data-checked={channel.id === channelId}
                      onSelect={() => handleSelectChannel(channel.id)}
                    >
                      <ChannelAvatar channelId={channel.id} />
                      <span className="truncate">{channel.name}</span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
              <button
                type="button"
                className="flex w-full cursor-pointer items-center gap-2 border-t px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                onClick={handleOpenCreateChannel}
              >
                <Plus className="size-4" />
                Create channel
              </button>
            </Command>
          )}
        </PopoverContent>
      </Popover>

      <Dialog
        open={isCreateChannelOpen}
        onOpenChange={setIsCreateChannelOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create new channel</DialogTitle>
            <DialogDescription>
              Create a new channel in your organization.
            </DialogDescription>
          </DialogHeader>
          <CreateChannelForm />
        </DialogContent>
      </Dialog>
    </>
  );
}
