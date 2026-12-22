import { cn } from "@/lib/utils";

// Canal não tem imagem: cada um ganha um degradê estável, derivado do id.
const GRADIENTS = [
  "bg-linear-to-br from-teal-400 to-blue-500",
  "bg-linear-to-br from-orange-400 to-pink-500",
  "bg-linear-to-br from-violet-400 to-blue-500",
  "bg-linear-to-br from-lime-400 to-amber-500",
];

function pickGradient(channelId: string) {
  let hash = 0;

  for (const char of channelId) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  }

  return GRADIENTS[hash % GRADIENTS.length];
}

type ChannelAvatarProps = {
  channelId: string;
  className?: string;
};

export function ChannelAvatar({ channelId, className }: ChannelAvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block size-6 shrink-0 rounded-full",
        pickGradient(channelId),
        className,
      )}
    />
  );
}
