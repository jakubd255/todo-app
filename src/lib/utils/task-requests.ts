import completeTaskAction from "@/actions/tasks/complete-task";
import patchTaskAction from "@/actions/tasks/patch-task";
import { TaskQuickPatch } from "@/components/main/tasks/task-quick-actions";
import { useTasks } from "@/components/providers/tasks-provider";
import { Task } from "@/db/schema/tasks";
import { toast } from "sonner";
import { optimistic, track } from "./optimistic";
import { positionAfter } from "./position";
import completeTasksAction from "@/actions/tasks/complete-tasks";
import deleteTasksAction from "@/actions/tasks/delete-tasks";
import duplicateTasksAction from "@/actions/tasks/duplicate-tasks";
import patchTasksAction from "@/actions/tasks/patch-tasks";
import duplicateTaskAction from "@/actions/tasks/duplicate-task";

type TaskStore = ReturnType<typeof useTasks>;
type Change = {id: string; next: TaskQuickPatch; previous: TaskQuickPatch};

export const BULK_TOAST_ID = "bulk-update";

export const persistPatch = (store: TaskStore, id: string, next: TaskQuickPatch, previous: TaskQuickPatch) =>
    optimistic(
        () => store.updateTask(id, next),
        () => patchTaskAction({id, ...next}),
        () => store.updateTask(id, previous)
    );

export const persistDone = (store: TaskStore, task: Task, done: boolean) =>
    optimistic(
        () => store.updateTask(task.id, {completedAt: done ? new Date() : null}),
        () => completeTaskAction(task.id, done),
        () => store.updateTask(task.id, {completedAt: task.completedAt})
    );

export const persistPatches = (store: TaskStore, changes: Change[]) =>
    optimistic(
        () => changes.forEach(({id, next}) => store.updateTask(id, next)),
        () => patchTasksAction(changes.map(({id, next}) => ({id, ...next}))),
        () => changes.forEach(({id, previous}) => store.updateTask(id, previous))
    );

export const persistDoneMany = (store: TaskStore, list: Task[], done: boolean) =>
    optimistic(
        () => list.forEach(task => store.updateTask(task.id, {completedAt: done ? new Date() : null})),
        () => completeTasksAction(list.map(task => task.id), done),
        () => list.forEach(task => store.updateTask(task.id, {completedAt: task.completedAt}))
    );

export const persistDeleteMany = (store: TaskStore, list: Task[]) =>
    optimistic(
        () => list.forEach(task => store.deleteTask(task.id)),
        () => deleteTasksAction(list.map(task => task.id)),
        () => store.addTasks(list)
    );

export const persistCopy = async (store: TaskStore, task: Task) => {
    const siblings = store.tasks.filter(t => t.projectId === task.projectId);
    const position = positionAfter(siblings, task.id);
    if(!position) return false;

    const result = await track(duplicateTaskAction(task.id, position)).catch(() => null);
    if(!result?.success) return false;

    store.addTask(result.task);
    return true;
}

export const persistCopies = async (store: TaskStore, list: Task[]) => {
    const items = list.flatMap(task => {
        const siblings = store.tasks.filter(t => t.projectId === task.projectId);
        const position = positionAfter(siblings, task.id);
        return position ? [{id: task.id, position}] : [];
    });
    if(items.length !== list.length) return false;

    const result = await track(duplicateTasksAction(items)).catch(() => null);
    if(!result?.success) return false;

    store.addTasks(result.tasks);
    return true;
}

export const reportUpdate = (ok: boolean, toastId: string) => {
    if(ok) return;
    toast.dismiss(toastId);
    toast.error("Could not update the task");
}

export const reportBulk = (ok: boolean, message: string) => {
    if(ok) return;
    toast.dismiss(BULK_TOAST_ID);
    toast.error(message);
}