import { Info } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { PostDraft, TikTokVisibility } from "./create-posts-types";
import { SettingCheckboxRow } from "./setting-checkbox-row";
import { SettingSwitchRow } from "./setting-switch-row";

type TiktokSettingsProps = {
  settings: PostDraft["tiktok"];
  onChange: (settings: PostDraft["tiktok"]) => void;
};

export function TiktokSettings({ settings, onChange }: TiktokSettingsProps) {
  // O TikTok não deixa conteúdo de marca ficar privado.
  const isPrivateBlocked = settings.discloseContent && settings.brandedContent;

  function handleBrandedContentChange(brandedContent: boolean) {
    onChange({
      ...settings,
      brandedContent,
      visibility:
        brandedContent && settings.visibility === "private"
          ? "public"
          : settings.visibility,
    });
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <p className="text-sm font-medium">Who can view this video</p>
        <Select
          value={settings.visibility ?? undefined}
          onValueChange={(visibility) =>
            onChange({ ...settings, visibility: visibility as TikTokVisibility })
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select who can view" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="public">Public to everyone</SelectItem>
            <SelectItem value="friends">Friends</SelectItem>
            <SelectItem value="private" disabled={isPrivateBlocked}>
              Only me
            </SelectItem>
          </SelectContent>
        </Select>
        {settings.visibility === null && (
          <p className="text-xs text-muted-foreground">Choose an option to continue.</p>
        )}
        {isPrivateBlocked && (
          <p className="text-xs text-muted-foreground">
            Branded content visibility cannot be set to private.
          </p>
        )}
      </div>

      <div className="space-y-2.5">
        <p className="text-sm font-medium">Allow users to</p>
        <SettingCheckboxRow
          label="Comment"
          checked={settings.allowComment}
          onCheckedChange={(allowComment) => onChange({ ...settings, allowComment })}
        />
        <SettingCheckboxRow
          label="Duet"
          checked={settings.allowDuet}
          onCheckedChange={(allowDuet) => onChange({ ...settings, allowDuet })}
        />
        <SettingCheckboxRow
          label="Stitch"
          checked={settings.allowStitch}
          onCheckedChange={(allowStitch) => onChange({ ...settings, allowStitch })}
        />
      </div>

      <SettingSwitchRow
        label="Disclose post content"
        description="Turn on to say this video promotes you, a brand, a product or a service."
        checked={settings.discloseContent}
        onCheckedChange={(discloseContent) =>
          onChange({
            ...settings,
            discloseContent,
            yourBrand: discloseContent ? settings.yourBrand : false,
            brandedContent: discloseContent ? settings.brandedContent : false,
          })
        }
      />

      {settings.discloseContent && (
        <div className="space-y-2.5">
          <SettingCheckboxRow
            label="Your brand"
            description="You are promoting yourself or your own business."
            checked={settings.yourBrand}
            onCheckedChange={(yourBrand) => onChange({ ...settings, yourBrand })}
          />
          <SettingCheckboxRow
            label="Branded content"
            description="You are promoting another brand or a third party."
            checked={settings.brandedContent}
            onCheckedChange={handleBrandedContentChange}
          />
          {(settings.yourBrand || settings.brandedContent) && (
            <p className="flex items-start gap-2 rounded-lg border bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
              <Info className="mt-0.5 size-3.5 shrink-0" />
              {settings.brandedContent
                ? 'Your video will be labeled as "Paid partnership".'
                : 'Your video will be labeled as "Promotional content".'}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
