import { indexOfLine } from "bun";
import type { UserType } from "./users.types";

export class UsersRepository {
    private readonly users: UserType[] = [];

    public paginate(): UserType[] { }

    public findById(id: number): UserType { }

    public existsByID(id: number): boolean { }

    public existsbyUsername(username: number): boolean { }

    public create(title: string, username: string, password: string): UserType | undefined {
        if (this.existsbyUsername(username)){
            return undefined;
        }
        const user: UserType = {
            id: this.nextId(),
            title, username, password
        } ;
        this.users.push(user);
        return user
     }

    public update(id: number, title: string,): UserType { }

    public destroy(id: number): UserType { }

    private nextId(): number {
        return Math.max(
            ...this.users.map(user => user.id),
            0
        ) + 1;
    }

}