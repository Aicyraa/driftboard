import { Context } from 'hono'
import type { NonErrorStatusCode, ErrorStatusCode } from '../types'

export const errorResponse = (
	c: Context,
	message: string,
	cause: string = 'internal server error',
	statusCode: ErrorStatusCode = 500
) => {
	return c.json(
		{
			statusCode,
			message,
			cause
		},
		statusCode
	)
}

export const successResponse = <T = unknown>(
	c: Context,
	message: string,
	payload: T,
	statusCode: NonErrorStatusCode = 200
) => {
	return c.json(
		{
			statusCode,
			message,
			payload
		},
		statusCode
	)
}
