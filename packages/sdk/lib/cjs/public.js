"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PublicEndpoints = void 0;
const session_1 = require("./session");
const PublicEndpoints = (o) => {
    const { POST } = new session_1.Session({ ...o, type: 'public' }); // no need to authenticate 
    return {
        // businessId is required by the API: a public endpoint refuses a request that does not name the organization
        login_enduser: (a) => (POST('/v1/login-enduser', a)),
    };
};
exports.PublicEndpoints = PublicEndpoints;
//# sourceMappingURL=public.js.map