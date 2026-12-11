import { ApplicatinoModule } from "./modules/application/application.module";

const application = new ApplicatinoModule().init.start();

export default {
    fetch: application.fetch,
    port: 3000,
};