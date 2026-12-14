import type { UsersRepository } from "./users.repository";

export class UsersController {
    constructor(private readonly repository: UsersRepository) { }
}