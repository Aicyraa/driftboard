import { z } from 'zod'

const envSchema = z.object({
    'DATABASE_URL': z.string().trim(),
    'PORT': z.number('Port must be a numbe!').min(4, 'Port must be in thousands'),
    'CLIENT_BASE_URL': z.httpUrl().trim()
})

const parse = envSchema.safeParse(process.env)

if (parse.error) {
    console.error(parse.error.message);
    process.exit(1)
}


export const env = parse.data
export type Env = z.infer<typeof envSchema>