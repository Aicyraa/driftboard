import { createFactory } from 'hono/factory'
import { signUpSchema, signInSchema } from './auth.schema'
import { auth } from '../../lib/auth'
import { zValidator } from '../../middlewares/validator'
import { errorResponse, successResponse } from '../../utils/response'

const factory = createFactory()

export const signup = factory.createHandlers(
	zValidator('form', signUpSchema),
	async c => {
		const { username, email, password } = c.req.valid('form')

		const { user } = await auth.api.signUpEmail({
			body: {
				name: username,
				email: email,
				password: password
			}
		})

		if (!user) {
			return errorResponse(c, 'account not created')
		}

		return successResponse(c, 'account created', { user }, 201)
	}
)

export const signin = factory.createHandlers(
	zValidator('form', signInSchema),
	async c => {
		const { email, password } = c.req.valid('form')

		const { user } = await auth.api.signInEmail({
			body: {
				email: email,
				password: password
			}
		})

		if (!user) {
			return errorResponse(c, 'invalid credentails')
		}

		return successResponse(
			c,
			'successfully signed in',
			{ name: user.name },
			201
		)
	}
)

export const signout = factory.createHandlers(async c => {
	const res = await auth.api.signOut()

	if (!res.success) {
		return errorResponse(c, 'failed to signout')
	}

	return successResponse(c, 'successfully signout', 200)
})

export const checkSession = factory.createHandlers(async c => {
    const session = await auth.api.getSession({
        headers: c.req.raw.headers
    })

    return successResponse<typeof session>(c, 'session data', session, 200)
})