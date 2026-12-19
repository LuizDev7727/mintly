import { Search } from "lucide-react"
import { debounce, parseAsInteger, useQueryState } from "nuqs"

import { Input } from "@/components/ui/input"

export function UsersFilter() {
  const [searchFilter, setSearchFilter] = useQueryState("users_search", {
    defaultValue: "",
  })

  const [, setCurrentPage] = useQueryState(
    "users_page",
    parseAsInteger.withDefault(0),
  )

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { value } = event.target

    setSearchFilter(value, {
      limitUrlUpdates: value !== "" ? debounce(500) : undefined,
    })
    // A new search starts from the first page.
    setCurrentPage(null)
  }

  return (
    <div className="relative w-full max-w-sm">
      <Input
        className="w-full peer ps-9"
        placeholder="Search by name or email"
        type="search"
        aria-label="Search customers"
        value={searchFilter}
        onChange={handleInputChange}
      />
      <div className="pointer-events-none absolute inset-y-0 inset-s-0 flex items-center justify-center ps-3 text-muted-foreground/80 peer-disabled:opacity-50">
        <Search aria-hidden="true" size={16} />
      </div>
    </div>
  )
}
