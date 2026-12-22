import { Hono } from "hono";
import { ApplicationController } from "./application.controller";
import { TasksModule } from '../tasks/tasks.module';

export class ApplicationModule {
    private readonly tasks: TasksModule;

    constructor() {
        this.tasks = new TasksModule();
    }
    public init(): ApplicationModule {
        return this;
    }
 
    public start(): Hono {
        return new Hono()
        .route('/application', new ApplicationController().routes())
        .route('/tasks', this.tasks.routes())
    }
}