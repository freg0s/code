import z from "zod"

export const taskSchema = z.object({
    id: z.int().positive(),
    title: z.string().trim().min(1),
    completed: z.boolean()
});

export const taskCreateSchema = taskSchema.pick({title: true});

export const taskUpdateSchema = taskSchema.omit({id: true}).partial();

export type TaskType = z.infer<typeof taskSchema>;

export type TaskCreateType = z.infer<typeof taskCreateSchema>;

export type TaskUpdateType = z.infer<typeof taskUpdateSchema>;