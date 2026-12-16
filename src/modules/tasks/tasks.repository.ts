import type { TasksType } from "./tasks.types";

export class TasksRepository {
    private readonly tasks: TasksType[] = [];

    public paginate(): TasksType[] {
        return [...this.tasks]
    }

    public findById(id: number): TasksType | undefined {
        return this.tasks.find(tasks => tasks.id === id)
    }


    public existsById(id: number): TasksType {
        return this.tasks.some(tasks => tasks.id === id)
    }

    public create(id: number, title: string, completed: boolean): TasksType | undefined {
        if (this.existsbyUsername(tasks)) {
            return undefined
        }
        const task: TasksType = {
            id: this.nextId(),
            title, completed

        };
        this.tasks.push(task);
        return task
    }

    public update(id: number, title: string, completed: boolean): TasksType | undefined {
        const task = this.findById(id);

        if (!task) {
            return undefined
        }

        task.title = title;
        return task
    }

    public toggleCompleted(id: number, title: string, comleted: boolean): TasksType | undefined {
        const toggle = this.findById(id);

        if (!toggle) {
            return undefined
        }

        toggle.completed = !toggle.completed;

        return toggle
    }
     
    public destroy(id: number): TasksType | undefined {
        const index = this.tasks.findIndex(tasks => tasks.id === id )

        if (index === -1) {
            return undefined
        }
        return this.tasks.splice(index,1)[0]

       

    }

    private nextId(): number {
        return Math.max(
            ...this.tasks.map(tasks => tasks.id),
            0
        ) + 1;
    }


}