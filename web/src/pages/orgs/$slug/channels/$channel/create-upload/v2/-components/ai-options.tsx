import type { PostDraft } from "./create-posts-types";
import { SettingSwitchRow } from "./setting-switch-row";

type AiOptionsProps = {
  ai: PostDraft["ai"];
  showShorts: boolean;
  onChange: (ai: PostDraft["ai"]) => void;
};

export function AiOptions({ ai, showShorts, onChange }: AiOptionsProps) {
  return (
    <section className="space-y-3">
      <h3 className="text-sm font-semibold">AI options</h3>
      <SettingSwitchRow
        label="Generate thumbnail"
        description="AI picks the cover"
        checked={ai.generateThumbnail}
        onCheckedChange={(generateThumbnail) => onChange({ ...ai, generateThumbnail })}
      />
      {showShorts && (
        <SettingSwitchRow
          label="Generate shorts"
          description="AI extracts the best moments"
          checked={ai.generateShorts}
          onCheckedChange={(generateShorts) => onChange({ ...ai, generateShorts })}
        />
      )}
    </section>
  );
}
