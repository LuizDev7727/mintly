import type { Meta, StoryObj } from "@storybook/react-vite";
import { InlineError } from "@/components/inline-error";

const meta = {
  title: "Components/InlineError",
  component: InlineError,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof InlineError>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Couldn't load notifications",
    description: "Something went wrong on our side. Nothing was lost.",
    actionLabel: "Try again",
    onAction: () => undefined,
  },
};

export const WithoutAction: Story = {
  args: {
    title: "Couldn't accept the invite",
    description: "Check your connection and try again.",
  },
};
