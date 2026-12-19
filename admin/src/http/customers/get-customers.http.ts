import { makeMockPerson } from "../mocks/people"

const PAGE_SIZE = 10
const TOTAL_CUSTOMERS = 57
const DAY_IN_MS = 24 * 60 * 60 * 1000

type GetCustomersParams = {
  pageIndex?: number
}

export type Customer = {
  id: string
  name: string
  email: string
  createdAt: string
}

export type GetCustomersResponse = {
  customers: Customer[]
  meta: {
    totalCount: number
    totalPages: number
  }
}

// Mocked: no admin endpoint yet. Newest customers come first.
export async function getCustomersHttp(
  params: GetCustomersParams,
): Promise<GetCustomersResponse> {
  const { pageIndex = 0 } = params

  const now = Date.now()
  const start = pageIndex * PAGE_SIZE
  const end = Math.min(start + PAGE_SIZE, TOTAL_CUSTOMERS)

  const customers: Customer[] = []
  for (let index = start; index < end; index++) {
    customers.push({
      ...makeMockPerson(index),
      createdAt: new Date(now - (index + 1) * 3 * DAY_IN_MS).toISOString(),
    })
  }

  return {
    customers,
    meta: {
      totalCount: TOTAL_CUSTOMERS,
      totalPages: Math.ceil(TOTAL_CUSTOMERS / PAGE_SIZE),
    },
  }
}
