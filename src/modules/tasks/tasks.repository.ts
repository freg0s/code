import type { TaskType } from "./tasks.types";

export class TasksRepository {
  private readonly tasks: TaskType[] = [];

  public paginate(search?: string): TaskType[] {
    if (!!search && search.length >= 3) {
      return [
        ...this.tasks.filter((task) =>
          task.title.toLowerCase().includes(search.toLowerCase()),
        ),
      ];
    }

    return [...this.tasks];
  }

  public findById(id: number): TaskType | undefined {
    return this.tasks.find((task) => task.id === id);
  }

  public existsById(id: number): boolean {
    return this.tasks.some((task) => task.id === id);
  }

  public create(title: string): TaskType | undefined {
    const task: TaskType = {
      id: this.nextId(),
      title,
      completed: false,
    };

    this.tasks.push(task);

    return task;
  }

  public update(
    id: number,
    title?: string,
    completed?: boolean,
  ): TaskType | undefined {
    const task = this.findById(id);

    if (!task) {
      return undefined;
    }

    if (title) {
      task.title = title;
    }

    if (completed !== undefined) {
      task.completed = completed;
    }

    return task;
  }

  public destroy(id: number): TaskType | undefined {
    const index = this.tasks.findIndex((task) => task.id === id);

    if (index === -1) {
      return undefined;
    }

    return this.tasks.splice(index, 1)[0];
  }

  private nextId(): number {
    return Math.max(...this.tasks.map((task) => task.id), 0) + 1;
  }
}
