import { TasksRepository } from "./tasks.repository";
import {Hono} from "hono"
export class TasksController {
    constructor (private readonly repository: TasksRepository) {}
    
    public routes(): Hono {
        return new Hono();
    }
}

