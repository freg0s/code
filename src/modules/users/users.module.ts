import { UsersController } from "./users.controller";
import { UsersRepository } from "./users.repository";

export class UserModule {
    private repository: UsersRepository;
    private controller: UsersController;

    constructor() {
        this.repository = new UsersRepository();
        this.controller = new UsersController(this.repository);

    }
}