import { Hono, Context, type TypedResponse } from "hono"

export class ApplicationController {
    public routes(): Hono {
        return new Hono().get("/health", this.health.bind(this));
    }
    public async health(c: Context): Promise<TypedResponse<{ message: string }>> {
        return c.json({ message: "Hello, world" });

    }
}
