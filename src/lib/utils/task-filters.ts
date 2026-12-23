import { Task } from "@/db/schema/tasks";
import { MainListSlug } from "../config/main-lists";

const isOpen = (t: Task) => !t.completedAt;

const openFirst = (a: Task, b: Task) => Number(!isOpen(a)) - Number(!isOpen(b));

export const inboxTasks = (tasks: Task[], includeCompleted = false) =>
    tasks.filter(t => !t.projectId && (includeCompleted || isOpen(t)));

export const projectTasks = (tasks: Task[], projectId: string, includeCompleted = false) =>
    tasks.filter(t => t.projectId === projectId && (includeCompleted || isOpen(t)));

const byDueDate = (a: Task, b: Task) => 
    (a.dueDate ?? "").localeCompare(b.dueDate ?? "");

export const overdueTasks = (tasks: Task[], today: string) =>
    tasks.filter(t => isOpen(t) && t.dueDate && t.dueDate < today).sort(byDueDate);

export const dueTodayTasks = (tasks: Task[], today: string) =>
    tasks.filter(t => isOpen(t) && t.dueDate === today);

export const upcomingTasks = (tasks: Task[], today: string) =>
    tasks.filter(t => isOpen(t) && t.dueDate && t.dueDate > today).sort(byDueDate);

export const mainListTaskCount = (tasks: Task[], slug: MainListSlug, today: string | null): number | undefined => {
    switch(slug) {
        case "inbox":
            return inboxTasks(tasks).length;
        case "today":
            if(!today) return undefined;
            return overdueTasks(tasks, today).length + dueTodayTasks(tasks, today).length;
        case "upcoming":
            if(!today) return undefined;
            return upcomingTasks(tasks, today).length;
        case "completed":
            return undefined;
    }
}

export const completedTasks = (tasks: Task[]) => 
    tasks.filter(t => !isOpen(t)).sort((a, b) => +new Date(b.completedAt!) - +new Date(a.completedAt!));