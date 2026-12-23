import type { Meta, StoryObj } from "@storybook/react-vite";
import { LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "@/components/segmented-control";

type Layout = "list" | "grid";

function SegmentedControlDemo({ initial }: { initial: Layout }) {
  const [value, setValue] = useState<Layout>(initial);

  return (
    <SegmentedControl
      label="Switch view"
      value={value}
      onChange={setValue}
      options={[
        { value: "list", label: "List view", icon: List },
        { value: "grid", label: "Grid view", icon: LayoutGrid },
      ]}
    />
  );
}

const meta = {
  title: "Components/SegmentedControl",
  component: SegmentedControlDemo,
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof SegmentedControlDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { initial: "list" },
};

export const SecondSelected: Story = {
  args: { initial: "grid" },
};
