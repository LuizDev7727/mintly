import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { PostDraft, YouTubeVisibility } from "./create-posts-types";
import { SettingSwitchRow } from "./setting-switch-row";

type YoutubeSettingsProps = {
  settings: PostDraft["youtube"];
  onChange: (settings: PostDraft["youtube"]) => void;
};

const VISIBILITY_OPTIONS: {
  value: YouTubeVisibility;
  label: string;
  description: string;
}[] = [
  { value: "public", label: "Public", description: "Anyone can watch." },
  { value: "unlisted", label: "Unlisted", description: "Anyone with the link can watch." },
  { value: "private", label: "Private", description: "Only you can watch." },
];

export function YoutubeSettings({ settings, onChange }: YoutubeSettingsProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <p className="text-sm font-medium">Visibility</p>
        <RadioGroup
          value={settings.visibility}
          onValueChange={(visibility) =>
            onChange({ ...settings, visibility: visibility as YouTubeVisibility })
          }
          className="gap-3"
        >
          {VISIBILITY_OPTIONS.map((option) => (
            <div key={option.value} className="flex items-start gap-2.5">
              <RadioGroupItem
                id={`youtube-visibility-${option.value}`}
                value={option.value}
                className="mt-0.5"
              />
              <Label
                htmlFor={`youtube-visibility-${option.value}`}
                className="flex-col items-start gap-0.5"
              >
                <span className="text-sm font-medium">{option.label}</span>
                <span className="text-xs font-normal text-muted-foreground">
                  {option.description}
                </span>
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <SettingSwitchRow
        label="Allow comments"
        description="People can comment on this video."
        checked={settings.allowComments}
        onCheckedChange={(allowComments) => onChange({ ...settings, allowComments })}
      />
    </div>
  );
}
