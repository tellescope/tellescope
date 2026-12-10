import { Session } from "./session";
export const PublicEndpoints = (o) => {
    const { POST } = new Session({ ...o, type: 'public' }); // no need to authenticate 
    return {
        // businessId is required by the API: a public endpoint refuses a request that does not name the organization
        login_enduser: (a) => (POST('/v1/login-enduser', a)),
    };
};
//# sourceMappingURL=public.js.map