import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { env } from './env'
import { secureHeaders } from 'hono/secure-headers'
import { logger } from 'hono/logger'
import { prettyJSON } from 'hono/pretty-json'
import { authentication } from './features/auth/auth.route'

export const app = new Hono().basePath('/api/v1').route('/auth', authentication)

app.use('/*', secureHeaders())
app.use(prettyJSON({ space: 4 }))
app.use(logger())
app.use(
	'api/v1/*',
	cors({
		origin: env.CLIENT_BASE_URL,
		credentials: true,
		maxAge: 6000
	})
)

export type AppType = typeof app
