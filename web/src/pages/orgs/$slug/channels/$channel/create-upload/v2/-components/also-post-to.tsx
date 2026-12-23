import type { Integration } from "@/types/integration";
import {
  NETWORK_LABEL,
  NETWORK_PROVIDERS,
  type NetworkProvider,
  type PostDraft,
} from "./create-posts-types";
import { SettingCheckboxRow } from "./setting-checkbox-row";

type AlsoPostToProps = {
  activeNetwork: NetworkProvider;
  integrations: Integration[];
  networks: PostDraft["networks"];
  hasVideo: boolean;
  hasImage: boolean;
  onToggle: (provider: NetworkProvider, enabled: boolean) => void;
};

export function AlsoPostTo({
  activeNetwork,
  integrations,
  networks,
  hasVideo,
  hasImage,
  onToggle,
}: AlsoPostToProps) {
  const others = NETWORK_PROVIDERS.filter((provider) => provider !== activeNetwork);

  return (
    <section className="space-y-3">
      <h3 className="text-sm font-semibold">Also post to</h3>
      {others.map((provider) => {
        const integration = integrations.find((item) => item.provider === provider);
        // Só o Instagram publica imagem; as outras redes são só de vídeo.
        const isVideoOnly = provider !== "INSTAGRAM" && hasImage && !hasVideo;
        const isUnavailable = !integration || isVideoOnly;

        return (
          <SettingCheckboxRow
            key={provider}
            label={NETWORK_LABEL[provider]}
            description={
              !integration
                ? "Not connected"
                : isVideoOnly
                  ? "Videos only"
                  : integration.name
            }
            checked={networks[provider] && !isUnavailable}
            disabled={isUnavailable}
            onCheckedChange={(enabled) => onToggle(provider, enabled)}
          />
        );
      })}
    </section>
  );
}
