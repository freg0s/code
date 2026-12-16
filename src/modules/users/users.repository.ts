import { indexOfLine } from "bun";
import type { UserType } from "./users.types";

export class UsersRepository {
    private readonly users: UserType[] = [];

    public paginate(): UserType[] {
        return [...this.users];
    }

    public findById(id: number): UserType {
        return this.users.find(user => user.id === id)
    }

    public existsByID(id: number): boolean {
        return this.users.some(user => user.id === id)
    }

    public existsbyUsername(username: number): boolean {
        return this.users.some(
            user => user.username.toLowerCase() === username.toLowerCase(),
        );
    }

    public create(title: string, username: string, password: string): UserType | undefined {
        if (this.existsbyUsername(username)) {
            return undefined;
        }
        const user: UserType = {
            id: this.nextId(),
            title, username, password
        };
        this.users.push(user);
        return user
    }

    public update(id: number, title: string,): UserType {
        const user = this.findById(id);

        if (!user) {
            return undefined
        }

        user.title = title;
        return user
    }

    public destroy(id: number): UserType | undefined {
        const index = this.users.findIndex(user => user.id === id);

        if (index === -1) {
            return undefined
        }
        return this.users.splice(index, 1)[0];
    }

    private nextId(): number {
        return Math.max(
            ...this.users.map(user => user.id),
            0
        ) + 1;
    }

}