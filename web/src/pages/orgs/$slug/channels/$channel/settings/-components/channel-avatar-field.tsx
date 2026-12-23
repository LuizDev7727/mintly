import { Button } from "@/components/ui/button";
import { ChannelAvatar } from "@/components/channel-avatar";

type ChannelAvatarFieldProps = {
  channelId: string;
};

export function ChannelAvatarField({ channelId }: ChannelAvatarFieldProps) {
  return (
    <div className="flex items-center gap-4">
      <ChannelAvatar channelId={channelId} className="size-16 rounded-xl" />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="text-sm font-medium">Channel avatar</p>
        <p className="text-xs text-muted-foreground">
          PNG, JPEG, SVG (less than 5MB)
        </p>
      </div>
      {/* Canal ainda não guarda imagem: o avatar é um degradê derivado do id. */}
      <Button type="button" variant="outline" size="sm" disabled>
        Upload
      </Button>
    </div>
  );
}
