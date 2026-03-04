import {z} from "zod";

export const createUserSchema = z.object({
    email: z.email(),
    password: z.string().min(6),
    name: z.string().min(3).optional(),
    photo: z.url().optional()
});

export const loginUserSchema = z.object({
    email: z.email(),
    password: z.string().min(6)
})

export const createRoomSchema = z.object({
    name: z.string().min(3)
})