import { useViewMode } from "@/context/view-mode-context";
import { LayoutGrid, TextAlignJustify } from "lucide-react";
import { SegmentedControl } from "./segmented-control";

const VIEW_OPTIONS = [
  { value: "list", label: "List view", icon: TextAlignJustify },
  { value: "grid", label: "Grid view", icon: LayoutGrid },
] as const;

export function SwitchViewMode() {
  const { view, setView } = useViewMode();

  return (
    <SegmentedControl
      label="View mode"
      value={view}
      options={[...VIEW_OPTIONS]}
      onChange={(value) => setView(value)}
    />
  );
}
