import type { Meta, StoryObj } from "@storybook/react-vite";
import { InviteNotificationCard } from "@/components/invite-notification-card";

const meta = {
  title: "Components/InviteNotificationCard",
  component: InviteNotificationCard,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="w-110 border">
        <Story />
      </div>
    ),
  ],
  args: {
    invite: {
      id: "invite-1",
      role: "member",
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      organization: {
        id: "org-1",
        name: "Vercel",
        slug: "vercel",
        logo: null,
      },
      author: { name: "Alex Moreno", avatarUrl: null },
    },
    isAccepting: false,
    isDeclining: false,
    hasAcceptFailed: false,
    hasDeclineFailed: false,
    onAccept: () => undefined,
    onDecline: () => undefined,
  },
} satisfies Meta<typeof InviteNotificationCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Accepting: Story = {
  args: { isAccepting: true },
};

export const Declining: Story = {
  args: { isDeclining: true },
};

export const FailedToAccept: Story = {
  args: { hasAcceptFailed: true },
};

export const FailedToDecline: Story = {
  args: { hasDeclineFailed: true },
};
