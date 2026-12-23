import { NetworkIcon } from "./network-icon";
import {
  NETWORK_LABEL,
  NETWORK_PROVIDERS,
  type NetworkProvider,
  type PostDraft,
} from "./create-posts-types";

type NetworkTabsProps = {
  active: NetworkProvider;
  networks: PostDraft["networks"];
  onSelect: (provider: NetworkProvider) => void;
};

export function NetworkTabs({ active, networks, onSelect }: NetworkTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Network"
      className="flex items-center gap-1 rounded-full border bg-muted/40 p-1"
    >
      {NETWORK_PROVIDERS.map((provider) => (
        <button
          key={provider}
          type="button"
          role="tab"
          aria-selected={active === provider}
          data-active={active === provider}
          onClick={() => onSelect(provider)}
          className="flex cursor-pointer items-center gap-2 rounded-full border border-transparent px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground data-[active=true]:border-border data-[active=true]:bg-background data-[active=true]:font-medium data-[active=true]:text-foreground"
        >
          <NetworkIcon provider={provider} className="size-4" />
          {NETWORK_LABEL[provider]}
          {networks[provider] && (
            <span className="size-1.5 rounded-full bg-primary" aria-label="Selected" />
          )}
        </button>
      ))}
    </div>
  );
}
