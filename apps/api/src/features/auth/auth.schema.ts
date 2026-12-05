import { z } from 'zod'

export const signUpSchema = z.object({
    username: z.string().min(3, 'Username must be atleast 3 characters'),
    email: z.email('Email is invalid').trim(),
    password: z.string().min(3, 'Password must be atleast 3 characters')
}) 

export const signInSchema = z.object({
    email: z.email('Email is invalid').trim(),
    password: z.string().min(8, 'Password must be 8 characters')
}) 

export type SignUpType = z.infer<typeof signUpSchema>
export type SignInType = z.infer<typeof signInSchema>


