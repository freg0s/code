import { Hono } from "hono";
import { ApplicationController } from "./application.controller";
export class ApplicationModule {
    public init(): ApplicationModule {
        return this;
    }
 
    public start(): Hono {
        return new Hono()
        .route('/application', new ApplicationController().routes());
    }
}