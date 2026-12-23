import { DangerZone } from "@/components/danger-zone";
import { ConfirmDeleteChannelDialog } from "./confirm-delete-channel-dialog";

type DeleteChannelProps = {
  id: string;
  name: string;
};

export function DeleteChannel({ id, name }: DeleteChannelProps) {
  return (
    <DangerZone
      title="Delete channel"
      description="Permanently remove this channel and everything in it."
      warning="Deleting this channel will also remove its posts and projects"
      hint="Its integrations are disconnected. Make sure you have downloaded anything you want to keep."
    >
      <ConfirmDeleteChannelDialog id={id} name={name} />
    </DangerZone>
  );
}
