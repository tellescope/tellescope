import { Session } from "./session"

export const PublicEndpoints = (o?: { host?: string }) => {
  const { POST } = new Session({ ...o, type: 'public' }) // no need to authenticate 

  return {
    // businessId is required by the API: a public endpoint refuses a request that does not name the organization
    login_enduser: (a: { businessId: string, email?: string, id?: string, phone?: string, password: string }) => (
      POST<any, { authToken: string }>('/v1/login-enduser', a)
    ),
  }
}