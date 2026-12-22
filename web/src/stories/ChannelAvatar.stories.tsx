import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChannelAvatar } from "@/components/channel-avatar";

const meta = {
  title: "Components/ChannelAvatar",
  component: ChannelAvatar,
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof ChannelAvatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { channelId: "channel-1" },
};

export const Large: Story = {
  args: { channelId: "channel-1", className: "size-10" },
};

export const Gradients: Story = {
  args: { channelId: "channel-1" },
  render: () => (
    <div className="flex gap-2">
      {["a", "b", "c", "d", "e", "f"].map((id) => (
        <ChannelAvatar key={id} channelId={id} />
      ))}
    </div>
  ),
};
