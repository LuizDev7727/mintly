export type GetOverviewResponse = {
  totalCustomers: number
  totalWaitlist: number
}

// Mocked: no admin endpoint yet.
export async function getOverviewHttp(): Promise<GetOverviewResponse> {
  return {
    totalCustomers: 57,
    totalWaitlist: 40,
  }
}
