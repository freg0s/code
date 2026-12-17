import { TasksController } from "./tasks.controller";
import { TasksRepository } from "./tasks.repository";

export class TasksModule {
    private repository: TasksRepository;
    private controller: TasksController;

    constructor() {
        this.repository = new TasksRepository();
        this.controller = new TasksController(this.repository);
               
    }
}

const rep = new TasksRepository()

