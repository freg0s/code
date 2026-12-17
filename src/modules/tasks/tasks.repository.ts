import type { TasksType } from "./tasks.types";

export class TasksRepository {
    private readonly tasks: TasksType[] = [];

    public paginate(): TasksType[] {
        if (!!search && search.length ?? 0 >= 3) {
            return [
                ...this.tasks.filter((task) =>
                    task.title.toLowerCase().includes(search.toLowerCase()),
                )
            ];
        }
        return [...this.tasks]
    }

    public findById(id: number): TasksType | undefined {
        return this.tasks.find(tasks => tasks.id === id)
    }


    public existsById(id: number): boolean {
        return this.tasks.some(tasks => tasks.id === id)
    }



    public create(title: string): TasksType {
        const task: TasksType = {
            id: this.nextId(),
            title,
            completed: false
        };
        this.tasks.push(task);
        return task;
    }

    public update(id: number, title: string, completed: boolean): TasksType | undefined {
        const task = this.findById(id);

        if (!task) {
            return undefined
        }
        if (title) {
            task.title = title
        }

        if (completed !== undefined) {
            task.completed = completed
        }

        return task
    }

    public destroy(id: number): TasksType | undefined {
        const index = this.tasks.findIndex(tasks => tasks.id === id)

        if (index === -1) {
            return undefined
        }
        return this.tasks.splice(index, 1)[0]

    }

    private nextId(): number {
        return Math.max(
            ...this.tasks.map(tasks => tasks.id), 0) + 1;
    }

}