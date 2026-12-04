import { zValidator as zv } from '@hono/zod-validator'
import type { ValidationTargets } from 'hono'
import type { ZodType } from 'zod'
import { errorResponse } from '../utils/response'

export const zValidator = <
	Target extends keyof ValidationTargets,
	T extends ZodType
>(
	target: Target,
	schema: T
) =>
	zv(target, schema, (result, c) => {
		if (!result.success) {
			return errorResponse(
				c,
				'invalid credentials',
				result.error.message,
				400
			)
		}
	})
