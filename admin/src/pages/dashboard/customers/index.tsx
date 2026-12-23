import { createFileRoute } from '@tanstack/react-router'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { CreateUserForm } from './-components/create-user-form'
import { Button } from '@/components/ui/button'
import { UsersList } from './-components/users-list'
import { UsersFilter } from './-components/users-filter'


export const Route = createFileRoute('/dashboard/customers/')({
  head: () => ({
    meta: [
      {
        name: "description",
        content: "Sign in to your Mintly account."
      },
      { title: "Customers | Mintly" },
    ],
  }),
  component: CustomersPage,
})

function CustomersPage() {
  return (
    <div className="space-y-2">

      <div className="w-full flex items-center gap-x-2">
        <UsersFilter/>
        <Dialog>
          <DialogTrigger render={<Button/>}>
            Create User
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create User</DialogTitle>
              <DialogDescription>
                Create the user that wants to try the product
              </DialogDescription>
            </DialogHeader>
            <CreateUserForm/>
          </DialogContent>
        </Dialog>
      </div>

      <UsersList/>
    </div>
  )
}
