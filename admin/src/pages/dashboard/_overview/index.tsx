import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/_overview/')({
  head: () => ({
    meta: [
      {
        name: "description",
        content: "Sign in to your Mintly account."
      },
      { title: "Overview | Mintly" },
    ],
  }),
  component: OverviewPage,
})

function OverviewPage() {
  return <div>Hello "/dashboard/_overview/"!</div>
}
