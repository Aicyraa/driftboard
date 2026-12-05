import { Hono } from 'hono'
import { checkSession, signin, signout, signup } from './auth.controller'

export const authentication = new Hono()
	.post('/signup', ...signup)
	.post('/signin', ...signin)
	.get('/signout', ...signout)
    .get('/me', ...checkSession)
