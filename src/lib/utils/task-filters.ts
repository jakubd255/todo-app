import { Task } from "@/db/schema/tasks";

const isOpen = (t: Task) => !t.completedAt;

export const inboxTasks = (tasks: Task[]) => 
    tasks.filter(t => isOpen(t) && !t.projectId);

export const projectTasks = (tasks: Task[], projectId: string) =>
    tasks.filter(t => isOpen(t) && t.projectId === projectId);

const byDueDate = (a: Task, b: Task) => 
    (a.dueDate ?? "").localeCompare(b.dueDate ?? "");

export const overdueTasks = (tasks: Task[], today: string) =>
    tasks.filter(t => isOpen(t) && t.dueDate && t.dueDate < today).sort(byDueDate);

export const dueTodayTasks = (tasks: Task[], today: string) =>
    tasks.filter(t => isOpen(t) && t.dueDate === today);

export const upcomingTasks = (tasks: Task[], today: string) =>
    tasks.filter(t => isOpen(t) && t.dueDate && t.dueDate > today).sort(byDueDate);