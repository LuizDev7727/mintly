import { useQuery } from "@tanstack/react-query"
import { parseAsInteger, useQueryState } from "nuqs"

import { getCustomersHttp } from "@/http/customers/get-customers.http"
import { UsersCard } from "./users-card"
import { UsersEmpty } from "./users-emtpy"
import { UsersLoading } from "./users-loading"
import { UsersPagination } from "./users-pagination"

export function UsersList() {
  const [currentPage] = useQueryState(
    "users_page",
    parseAsInteger.withDefault(0),
  )

  const { data, isPending } = useQuery({
    queryKey: ["customers", currentPage],
    queryFn: () => getCustomersHttp({
      pageIndex: currentPage
    }),
  })

  if (isPending) {
    return <UsersLoading />
  }

  if (!data || data.customers.length === 0) {
    return <UsersEmpty />
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {data.customers.map((customer) => (
          <UsersCard key={customer.id} user={customer} />
        ))}
      </div>

      <UsersPagination
        totalPages={data.meta.totalPages}
        totalCount={data.meta.totalCount}
      />
    </div>
  )
}
