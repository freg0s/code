import z from "zod";



export type AEnv = {};

export type AResult<T> = AResultSuccess<T> | AResultFailed;

export type AResultSuccess<T> = { status: true; data: T };
export type AResultFailed = { status: false; error: string };

export const IDParamSchema = z.object({
  id: z.string().regex(/^\d+$/).transform(Number).pipe(z.int().positive()),
});

export type IDParamType = z.infer<typeof IDParamSchema>;
