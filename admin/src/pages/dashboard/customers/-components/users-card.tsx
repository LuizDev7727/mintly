import { CalendarDays, Mail } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import type { Customer } from "@/http/customers/get-customers.http"

type UsersCardProps = {
  user: Customer
}

const createdAtFormatter = new Intl.DateTimeFormat("en-US", {
  day: "2-digit",
  month: "short",
  year: "numeric",
})

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("")
}

export function UsersCard({ user }: UsersCardProps) {
  return (
    <div className="flex items-start gap-x-3 rounded-lg border bg-card p-4 transition-colors hover:bg-muted/50">
      <Avatar className="size-10">
        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
      </Avatar>

      <div className="min-w-0 flex-1 space-y-1.5">
        <h3 className="truncate text-sm leading-tight font-semibold text-foreground">
          {user.name}
        </h3>

        <div className="flex items-center gap-x-1.5 text-xs text-muted-foreground">
          <Mail aria-hidden="true" className="size-3 shrink-0" />
          <p className="truncate">{user.email}</p>
        </div>

        <div className="flex items-center gap-x-1.5 text-xs text-muted-foreground">
          <CalendarDays aria-hidden="true" className="size-3 shrink-0" />
          <p>
            Joined{" "}
            <time dateTime={user.createdAt}>
              {createdAtFormatter.format(new Date(user.createdAt))}
            </time>
          </p>
        </div>
      </div>
    </div>
  )
}
