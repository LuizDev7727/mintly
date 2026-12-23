import { makeMockPerson } from "../mocks/people"

const WAITLIST_SIZE = 40

export type WaitlistUser = {
  id: string
  name: string
  email: string
}

export type GetWaitlistResponse = {
  users: WaitlistUser[]
}

// Mocked: no admin endpoint yet.
export async function getWaitlistHttp(): Promise<GetWaitlistResponse> {
  const users = Array.from({ length: WAITLIST_SIZE }, (_, index) =>
    makeMockPerson(index + 100),
  )

  return { users }
}
