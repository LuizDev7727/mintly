import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/waitlist/')({
  head: () => ({
    meta: [
      {
        name: "description",
        content: "Sign in to your Mintly account."
      },
      { title: "Waitlist | Mintly" },
    ],
  }),
  component: WaitlistPage,
})

function WaitlistPage() {
  return <div>Hello "/dashboard/waitlist/"!</div>
}
