import type { TasksRepository } from "./tasks.repository";
import { Hono, Context, type TypedResponse } from "hono"
import {
    AEnv,
    AResult,
    IDParamSchema
} from "../application/application.types";
import type { TaskType } from "./tasks.types";
import type {IDParamType,}  from "../application/application.types";
import { ApplicationValidator } from "../application/application.validator";
import { type TaskType, taskCreateSchema, taskUpdateSchema } from "./tasks.types";

export class TasksController {
    constructor(private readonly repository: TasksRepository) { }

    public routes(): Hono {
        return new Hono()
            .get('/', this.paginate.bind(this))
            .get('/:id', ApplicationValidator.validate("param", IDParamSchema), this.findById.bind(this))
            .post('/', ApplicationValidator.validate("json", taskCreateSchema), this.create.bind(this))
            .patch('/:id', ApplicationValidator.validate("param", IDParamSchema), ApplicationValidator.validate("json", taskUpdateSchema), 
            this.update.bind(this))
            .delete('/:id', ApplicationValidator.validate("param", IDParamSchema), this.destroyById.bind(this))


    }

    public async paginate(c: Context): Promise<TypedResponse<AResult<TaskType[]>>> {
        const data = this.repository.paginate(c.req.query("search"));

        return c.json({ status: true, data });
    }
    public async create(
        c: Context<AEnv, "/", { out: { json: TaskCreateType } }>
    ): Promise<TypedResponse<AResult<TaskType>>> {
        const { title, completed } = c.req.valid("json");
        const task = this.repository.create(title);

        if (!task) {
            return c.json({ status: false, error: "Interval sever error" }, 500);
        }
        return c.json({ status: true, data: task })
    }

    public async findById(
        c: Context<AEnv, "/:id", { out: { param: IDParamType } }>,
    ): Promise<TypedResponse<AResult<TaskType>>> {
        const { id } = c.req.valid("param");
        const task = this.repository.findById(id);

        if (!task) {
            return c.json({ status: false, error: "TASK NOT FOUND" }, 404);
        }
        return c.json({ status: true, data: task })
    }

    public async update(
        c: Context<AEnv, "/", { out: { param: IDParamType, json: TaskUpdateType } }>
    ): Promise<TypedResponse<AResult<TaskType>>> {
        const { id } = c.req.valid("param");
        const { title, completed } = c.req.valid("json");
        const task = this.repository.update(id, title, completed);

        if (!task) {
            return c.json({ status: false, error: "TASK NOT FOUND" }, 404);
        }
        return c.json({ status: true, data: task })

    }

    public async destroyById(
        c: Context<AEnv, "/:id", { out: { param: IDParamType } }>,
    ): Promise<TypedResponse<AResult<TaskType>>> {
        const { id } = c.req.valid("param");
        const task = this.repository.destroy(id);

        if (!task) {
            return c.json({ status: false, error: "TASK NOT FOUND" }, 404);
        }
        return c.json({ status: true, data: task })
    }
}


