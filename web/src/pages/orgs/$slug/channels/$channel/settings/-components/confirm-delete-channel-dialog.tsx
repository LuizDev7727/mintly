import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "@tanstack/react-router";
import { toast } from "sonner";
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
import { Spinner } from "@/components/ui/spinner";
import { deleteChannelHttp } from "@/http/channel/delete-channel.http";
import { getOrganizationOverviewHttp } from "@/http/organization/get-organization-overview.http";
import { getProjectsHttp } from "@/http/projects/get-projects.http";

type ConfirmDeleteChannelDialogProps = {
  id: string;
  name: string;
};

function pluralize(count: number, singular: string) {
  return `${count} ${singular}${count === 1 ? "" : "s"}`;
}

export function ConfirmDeleteChannelDialog({
  id,
  name,
}: ConfirmDeleteChannelDialogProps) {
  const { slug } = useParams({ from: "/orgs/$slug" });
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [confirmation, setConfirmation] = useState("");

  const { data: overview } = useQuery({
    queryKey: ["overview", slug],
    queryFn: () => getOrganizationOverviewHttp({ orgSlug: slug }),
    enabled: open,
  });

  const { data: projects } = useQuery({
    queryKey: ["channel-projects-count", slug, id],
    queryFn: () =>
      getProjectsHttp({
        orgSlug: slug,
        channelId: id,
        pageIndex: 0,
        titleFilter: null,
        statusFilter: null,
        ownerId: null,
      }),
    enabled: open,
  });

  const postsCount = overview?.overview.channels.find(
    (channel) => channel.id === id,
  )?.totalPosts;
  const projectsCount = projects?.meta.totalCount;
  const hasCounts = postsCount !== undefined && projectsCount !== undefined;

  const isConfirmed = confirmation === name;

  const { mutateAsync: deleteChannel, isPending } = useMutation({
    mutationFn: deleteChannelHttp,
    onSuccess: () => {
      toast("Channel deleted successfully");
      navigate({ to: "/orgs/$slug", params: { slug } });
    },
  });

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      setConfirmation("");
    }
  }

  async function handleDeleteChannel() {
    await deleteChannel({ orgSlug: slug, channelId: id });
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="destructive" size="sm">
          Delete channel
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete {name}?</DialogTitle>
          <DialogDescription>
            This permanently removes the channel
            {hasCounts &&
              `, its ${pluralize(postsCount, "post")}, ${pluralize(projectsCount, "project")}`}{" "}
            and every file. This cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <Field>
          <FieldLabel htmlFor="confirm-channel-name">
            Type {name} to confirm
          </FieldLabel>
          <Input
            id="confirm-channel-name"
            value={confirmation}
            onChange={(event) => setConfirmation(event.target.value)}
            autoComplete="off"
          />
        </Field>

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
            disabled={!isConfirmed || isPending}
            onClick={handleDeleteChannel}
          >
            {isPending && <Spinner />}
            Delete channel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
