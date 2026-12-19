import type { TasksRepository } from "./tasks.repository";
import {Hono, Context, type TypedResponse} from "hono"
import type {
  AEnv,
  AResult,
  IDParamType,
} from "../application/application.types";
import type {TaskType} from "./tasks.types";

export class TasksController {
    constructor (private readonly repository: TasksRepository) {}
    
    public routes(): Hono {
        return new Hono();
    }

    public async paginate(c:Context): Promise<TypedResponse<AResult<TaskType[]>>> {
        const data = this.repository.paginate();

        return c.json({status: true, data});
    }

    public async findById(
        c: Context<AEnv, "/:id", {out: {param: IDParamType}}>,
    ): Promise<TypedResponse<AResult<TaskType>>> {
        const {id} = c.req.valid("param");
        const task = this.repository.findById(id);

        if (!task){
            return c.json({status: false, error: "TASK NOT FOUND"}, 404);
        }
        return c.json({status: true, data: task})
    }

  //  public async updateByID(
 //       c: Context<AEnv, "/:id", {out: {param: IDParamType}}>,
  //  ): Promise<TypedResponse<AResult<TaskType>>> {
  //      return;
  //  }

    public async destroyById(
        c: Context<AEnv, "/:id", {out: {param: IDParamType}}>,
    ): Promise<TypedResponse<AResult<TaskType>>> {
         const {id} = c.req.valid("param");
        const task = this.repository.destroy(id);

        if (!task){
            return c.json({status: false, error: "TASK NOT FOUND"}, 404);
        }
        return c.json({status: true, data: task})
    }
}


