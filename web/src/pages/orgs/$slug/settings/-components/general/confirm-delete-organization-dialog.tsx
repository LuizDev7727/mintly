import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { getOrganizationOverviewHttp } from "@/http/organization/get-organization-overview.http";

// A API ainda não tem endpoint de exclusão de organização.
const IS_DELETE_AVAILABLE = false;

type ConfirmDeleteOrganizationDialogProps = {
  name: string;
  slug: string;
};

function pluralize(count: number, singular: string) {
  return `${count} ${singular}${count === 1 ? "" : "s"}`;
}

export function ConfirmDeleteOrganizationDialog({
  name,
  slug,
}: ConfirmDeleteOrganizationDialogProps) {
  const [open, setOpen] = useState(false);
  const [confirmation, setConfirmation] = useState("");

  const { data } = useQuery({
    queryKey: ["overview", slug],
    queryFn: () => getOrganizationOverviewHttp({ orgSlug: slug }),
    enabled: open,
  });

  const channelsCount = data?.overview.channelsCount;
  const postsCount = data?.overview.channels.reduce(
    (total, channel) => total + channel.totalPosts,
    0,
  );
  const hasCounts = channelsCount !== undefined && postsCount !== undefined;

  const isConfirmed = confirmation === slug;

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      setConfirmation("");
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="destructive" size="sm">
          Delete organization
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete {name}?</DialogTitle>
          <DialogDescription>
            This permanently removes the organization
            {hasCounts &&
              `, its ${pluralize(channelsCount, "channel")}, ${pluralize(postsCount, "post")}`}{" "}
            and every file. This cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <Field>
          <FieldLabel htmlFor="confirm-organization-slug">
            Type {slug} to confirm
          </FieldLabel>
          <Input
            id="confirm-organization-slug"
            value={confirmation}
            onChange={(event) => setConfirmation(event.target.value)}
            autoComplete="off"
          />
        </Field>

        <p className="text-xs text-muted-foreground">
          Deleting organizations isn&apos;t available yet.
        </p>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            disabled={!isConfirmed || !IS_DELETE_AVAILABLE}
          >
            Delete organization
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
