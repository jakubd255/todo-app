import { TaskQuickPatch } from "@/components/main/tasks/task-quick-actions";
import { Task } from "@/db/schema/tasks";

const keysOf = (patch: TaskQuickPatch) => Object.keys(patch) as (keyof TaskQuickPatch)[];

export const previousValues = (task: Task, patch: TaskQuickPatch) =>
    Object.fromEntries(keysOf(patch).map(key => [key, task[key]])) as TaskQuickPatch;

export const hasChanges = (task: Task, patch: TaskQuickPatch) =>
    keysOf(patch).some(key => task[key] !== patch[key]);

export const countTasks = (count: number) => `${count} ${count === 1 ? "task" : "tasks"}`;