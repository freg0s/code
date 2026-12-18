import { zValidator} from "@hono/zod-validator";
import type {Context, ValidationTargets} from "hono";
import type z from "zod";

export class ApplicationValidator {
    public static validate<
    T extends z.ZodType,
    Target extends keyof ValidationTargets,
    >(target: Target, schema: T){
        return zValidator(target,schema, this.onValidate)
    }

    public static onValidate(
        result: {
            success: boolean;
            error?: {message: string};
        },
        c: Context,
    ){
    if (!result.success){
        return c.json(
            {status: false, error: result.error?.message ?? "INVALID DATE"},
            400,
        );
    }
    }
}

    