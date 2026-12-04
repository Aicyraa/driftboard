import { betterAuth } from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import { db } from './db'
import { env } from '../env'

export const auth = betterAuth({
	database: prismaAdapter(db, {
		provider: 'postgresql'
	}),
    trustedOriginss: [env.CLIENT_BASE_URL],
    emailAndPassword: {
        enabled: true
    },
})

export type AuthType = {
    user: typeof auth.$Infer.Session.user | null
    session: typeof auth.$Infer.Session.session | null
}
