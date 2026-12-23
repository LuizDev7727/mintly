import { Bell, Mail, RefreshCw, X } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { InlineError } from "@/components/inline-error";
import { InviteNotificationCard } from "@/components/invite-notification-card";
import { PullToRefresh } from "@/components/pull-to-refresh";
import {
  getPendingInvitesHttp,
  type GetPendingInvitesResponse,
} from "@/http/invitation/get-pending-invites.http";
import { acceptInviteHttp } from "@/http/invitation/accept-invite.http";
import { declineInviteHttp } from "@/http/invitation/decline-invite.http";
import { formatBadgeCount } from "@/utils/format-badge-count";

export function PendingInvites() {
  const queryClient = useQueryClient();

  const { data, isLoading, isError, isRefetching, refetch } = useQuery({
    queryKey: ["pending-invites"],
    queryFn: getPendingInvitesHttp,
  });

  const invites = data?.invites ?? [];
  const unreadCount = invites.length;

  const hasInvites = unreadCount > 0;
  // Sem dado nenhum: a lista não existe. Com dado: a lista antiga continua na tela.
  const hasLoadError = isError && !data;
  const hasRefreshError = isError && !!data;
  const isEmpty = !isLoading && !hasLoadError && !hasInvites;

  function removeInviteFromList(inviteId: string) {
    queryClient.setQueryData<GetPendingInvitesResponse>(
      ["pending-invites"],
      (old) => {
        if (!old) return old;

        return {
          invites: old.invites.filter((invite) => invite.id !== inviteId),
        };
      },
    );
  }

  const {
    mutate: handleAccept,
    isPending: isAccepting,
    isError: hasAcceptError,
    variables: acceptVariables,
  } = useMutation({
    mutationFn: acceptInviteHttp,
    // A falha aparece no próprio card, então não há toast global.
    onError: () => undefined,
    onSuccess: (_, variables) => {
      removeInviteFromList(variables.inviteId);
      queryClient.invalidateQueries({
        queryKey: ["organizations"],
      });
    },
  });

  const {
    mutate: handleDecline,
    isPending: isDeclining,
    isError: hasDeclineError,
    variables: declineVariables,
  } = useMutation({
    mutationFn: declineInviteHttp,
    onError: () => undefined,
    onSuccess: (_, variables) => removeInviteFromList(variables.inviteId),
  });

  async function handleRefresh() {
    await refetch();
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Open notifications"
          className="relative flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground data-[state=open]:bg-sidebar-accent"
        >
          <Bell size={16} />
          {hasInvites && (
            <>
              <span
                aria-hidden="true"
                className="absolute top-1 right-1.5 size-2 rounded-full bg-primary ring-2 ring-sidebar"
              />
              <span className="sr-only">{unreadCount} pending invites</span>
            </>
          )}
        </button>
      </SheetTrigger>

      <SheetContent
        side="right"
        showCloseButton={false}
        className="gap-0 bg-background p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-110"
      >
        <header className="flex h-14 shrink-0 items-center justify-between px-5">
          <SheetTitle className="text-base font-semibold">
            Notifications
          </SheetTitle>
          <SheetDescription className="sr-only">
            Invites to join organizations.
          </SheetDescription>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Refresh notifications"
              data-refreshing={isRefetching}
              disabled={isRefetching}
              onClick={() => refetch()}
              className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none data-[refreshing=true]:[&>svg]:animate-spin"
            >
              <RefreshCw size={16} />
            </button>
            <SheetClose asChild>
              <button
                type="button"
                aria-label="Close"
                className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X size={16} />
              </button>
            </SheetClose>
          </div>
        </header>

        <div className="flex shrink-0 gap-6 border-b px-5">
          <span
            aria-current="page"
            className="flex h-10 items-center gap-2 border-b-2 border-foreground text-sm font-medium text-foreground"
          >
            Invites
            {hasInvites && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                {formatBadgeCount(unreadCount)}
              </span>
            )}
          </span>
        </div>

        <PullToRefresh
          ariaLabel="Invites"
          className="min-h-0 flex-1 bg-transparent"
          onRefresh={handleRefresh}
        >
          {hasRefreshError && (
            <InlineError
              className="m-4"
              title="Couldn't refresh"
              description="Showing the notifications you already had."
              actionLabel="Try again"
              onAction={() => refetch()}
            />
          )}

          {hasLoadError && (
            <InlineError
              className="m-4"
              title="Couldn't load notifications"
              description="Something went wrong on our side. Nothing was lost."
              actionLabel="Try again"
              onAction={() => refetch()}
            />
          )}

          {isLoading && (
            <div aria-busy="true">
              {[0, 1, 2].map((item) => (
                <div key={item} className="flex gap-3 border-b px-5 py-4">
                  <Skeleton className="size-7 shrink-0 rounded-lg" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3 w-1/3" />
                    <Skeleton className="h-3 w-3/4" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {isEmpty && (
            <div className="flex flex-col items-center gap-3 px-8 pt-24 text-center">
              <div className="flex size-10 items-center justify-center rounded-xl border bg-muted text-muted-foreground">
                <Mail aria-hidden="true" className="size-4" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium">No pending invites</p>
                <p className="text-xs text-muted-foreground">
                  When someone invites you to an organization, it shows up
                  here.
                </p>
              </div>
            </div>
          )}

          {invites.map((invite) => {
            const isAcceptingThis =
              isAccepting && acceptVariables?.inviteId === invite.id;
            const isDecliningThis =
              isDeclining && declineVariables?.inviteId === invite.id;
            const hasAcceptFailed =
              hasAcceptError && acceptVariables?.inviteId === invite.id;
            const hasDeclineFailed =
              hasDeclineError && declineVariables?.inviteId === invite.id;

            return (
              <InviteNotificationCard
                key={invite.id}
                invite={invite}
                isAccepting={isAcceptingThis}
                isDeclining={isDecliningThis}
                hasAcceptFailed={hasAcceptFailed}
                hasDeclineFailed={hasDeclineFailed}
                onAccept={() => handleAccept({ inviteId: invite.id })}
                onDecline={() => handleDecline({ inviteId: invite.id })}
              />
            );
          })}
        </PullToRefresh>
      </SheetContent>
    </Sheet>
  );
}
