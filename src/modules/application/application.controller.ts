import { Hono, Context, type TypedResponse} from Hono

export class ApplicatinonController {
    public routes(): Hono {
        return new Hono().get("/application/health", this.health.bind(this));
    }
    public async health(c: Context): Promise<TypedResponse<{ message: string} >> {
        return c.json({message: "Hello, world"});

    }        
}
