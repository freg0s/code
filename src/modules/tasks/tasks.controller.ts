import { TasksRepository } from "./tasks.repository";

export class TasksController {
    constructor (private readonly repository: TasksRepository) {}
}

