import { Hono } from "hono";

export class ApplicationModule {
    private readonly controller: ApplicationController
    constructor() {
       this.controller = new ApplicationController();
    }

    public init(): ApplicationModule {
        return rhis;
    }

    public start(): Hono {I 
        return new Hono();
    }
}