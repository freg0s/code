import z from "zod"

export const userSchema = z.object ({
    id: z.int().positive(),
    title: z.string().trim().min(1),
    username: z.string().trim().min(1),
    password: z.string().min(8).refine((str)=> str.trim().length > 0)
})

export const userCreateSchema = userSchema.omit({id: true})
export const userUpdateSchema = userSchema.pick({title: true});
export const PublicUserSchema =  userSchema.pick({id: true, title: true, username: true})


export type UserType = z.infer <typeof userSchema>;
export type UserCreateType = z.infer <typeof userCreateSchema>;
export type UserUpdateType = z.infer <typeof userUpdateSchema>;
export type PublicUserType = z.infer <typeof PublicUserSchema>;