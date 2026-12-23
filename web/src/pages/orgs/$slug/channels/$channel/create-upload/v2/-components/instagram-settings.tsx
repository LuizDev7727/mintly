import type { PostDraft } from "./create-posts-types";
import { SettingSwitchRow } from "./setting-switch-row";

type InstagramSettingsProps = {
  settings: PostDraft["instagram"];
  onChange: (settings: PostDraft["instagram"]) => void;
};

export function InstagramSettings({ settings, onChange }: InstagramSettingsProps) {
  return (
    <SettingSwitchRow
      label="Allow comments"
      description="People can comment on this post."
      checked={settings.allowComments}
      onCheckedChange={(allowComments) => onChange({ ...settings, allowComments })}
    />
  );
}
