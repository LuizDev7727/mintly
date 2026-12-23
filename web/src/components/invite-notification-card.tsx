import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { InlineError } from "@/components/inline-error";
import { dayjs } from "@/lib/dayjs";
import { getInitials } from "@/utils/get-initials";
import type { GetPendingInvitesResponse } from "@/http/invitation/get-pending-invites.http";

type Invite = GetPendingInvitesResponse["invites"][number];

type InviteNotificationCardProps = {
  invite: Invite;
  isAccepting: boolean;
  isDeclining: boolean;
  hasAcceptFailed: boolean;
  hasDeclineFailed: boolean;
  onAccept: () => void;
  onDecline: () => void;
};

export function InviteNotificationCard({
  invite,
  isAccepting,
  isDeclining,
  hasAcceptFailed,
  hasDeclineFailed,
  onAccept,
  onDecline,
}: InviteNotificationCardProps) {
  const isProcessing = isAccepting || isDeclining;
  const role = invite.role
    ? invite.role.charAt(0).toUpperCase() + invite.role.slice(1)
    : null;

  return (
    <article className="flex gap-3 border-b px-5 py-3.5 transition-colors hover:bg-muted/40">
      <Avatar className="mt-0.5 size-7 rounded-lg after:rounded-lg">
        {invite.organization.logo && (
          <AvatarImage
            src={invite.organization.logo}
            alt=""
            className="rounded-lg"
          />
        )}
        <AvatarFallback className="rounded-lg text-xs">
          {getInitials(invite.organization.name)}
        </AvatarFallback>
      </Avatar>

      <div className="min-w-0 flex-1 space-y-2">
        <div className="space-y-0.5">
          <div className="flex items-baseline justify-between gap-3">
            <p className="truncate text-sm font-medium text-foreground">
              {invite.organization.name}
            </p>
            <time
              dateTime={invite.createdAt}
              className="shrink-0 text-xs text-muted-foreground"
            >
              {dayjs(invite.createdAt).fromNow()}
            </time>
          </div>
          <p className="truncate text-xs text-muted-foreground">
            Invited by{" "}
            <span className="font-medium text-foreground">
              {invite.author.name}
            </span>
            {role && <span aria-hidden="true"> · </span>}
            {role}
          </p>
        </div>

        {hasAcceptFailed && (
          <InlineError
            title="Couldn't accept the invite"
            description="Check your connection and try again."
          />
        )}
        {hasDeclineFailed && (
          <InlineError
            title="Couldn't decline the invite"
            description="Check your connection and try again."
          />
        )}

        <div className="flex gap-2">
          <Button
            type="button"
            size="xs"
            disabled={isProcessing}
            onClick={onAccept}
          >
            {isAccepting ? <Spinner /> : hasAcceptFailed ? "Try again" : "Accept"}
          </Button>
          <Button
            type="button"
            size="xs"
            variant="outline"
            disabled={isProcessing}
            onClick={onDecline}
          >
            {isDeclining ? <Spinner /> : "Decline"}
          </Button>
        </div>
      </div>
    </article>
  );
}
