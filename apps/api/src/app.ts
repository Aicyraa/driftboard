import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { env } from './env'
import { secureHeaders } from 'hono/secure-headers'

export const app = new Hono().basePath('/api/v1')

app.use('*', secureHeaders())
app.use('api/v1/*', cors({
    origin: env.CLIENT_BASE_URL,
    credentials: true,
    maxAge: 6000
}))

export type AppType = typeof app