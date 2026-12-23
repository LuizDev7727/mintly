import { InstagramIcon, TiktokIcon, YoutubeIcon } from "@/components/provider-icons";
import type { NetworkProvider } from "./create-posts-types";

type NetworkIconProps = {
  provider: NetworkProvider;
  className?: string;
};

export function NetworkIcon({ provider, className }: NetworkIconProps) {
  if (provider === "YOUTUBE") {
    return <YoutubeIcon className={className} />;
  }

  if (provider === "TIKTOK") {
    return <TiktokIcon className={className} />;
  }

  return <InstagramIcon className={className} />;
}
