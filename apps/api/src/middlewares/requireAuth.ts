import { createMiddleware } from "hono/factory";
import { auth } from "../lib/auth";
import { errorResponse } from "../utils/response";

export const requireAuth = createMiddleware(async (c , next) => {
    const session = await auth.api.getSession({
        headers: c.req.raw.headers
    })

    if (!session?.session || !session.user) {
        return errorResponse(c, 'Unauthenticated', 'No existing session', 401)        
    }
    
    c.set('user', session.user)
    c.set('session', session.session)
    await next()
})