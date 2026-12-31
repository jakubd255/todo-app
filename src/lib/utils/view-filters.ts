import { CreatedFilter, DateFilter, SortOption, ViewSettings } from "@/components/providers/view-options-provider";
import { Task } from "@/db/schema/tasks";
import { differenceInCalendarDays, isThisMonth, isThisWeek, parseISO } from "date-fns";
import { comparePosition } from "./position";

export type TaskFilters = Pick<ViewSettings, "date" | "created" | "priorities">;

const daysFromToday = (date: Date) => differenceInCalendarDays(date, new Date());

const matchesDate = (task: Task, filter: DateFilter) => {
    if(filter === "all") return true;
    if(filter === "none") return !task.dueDate;
    if(!task.dueDate) return false;

    const date = parseISO(task.dueDate);
    const days = daysFromToday(date);

    switch(filter) {
        case "today": return days === 0;
        case "week": return isThisWeek(date, {weekStartsOn: 1});
        case "next7": return days >= 0 && days < 7;
        case "month": return isThisMonth(date);
        case "next30": return days >= 0 && days < 30;
    }
}

const matchesCreated = (task: Task, filter: CreatedFilter) => {
    if(filter === "all") return true;

    const daysAgo = -daysFromToday(new Date(task.createdAt));

    switch(filter) {
        case "today": return daysAgo === 0;
        case "last7": return daysAgo < 7;
        case "last30": return daysAgo < 30;
    }
}

export const matchesFilters = (task: Task, {date, created, priorities}: TaskFilters) =>
    matchesDate(task, date)
    && matchesCreated(task, created)
    && (!priorities.length || priorities.includes(task.priority));

const time = (date: Date | null) => date ? new Date(date).getTime() : 0;

const comparators: Record<SortOption, (a: Task, b: Task) => number> = {
    manual: comparePosition,
    dueDate: (a, b) => (a.dueDate ?? "9999").localeCompare(b.dueDate ?? "9999"),
    createdAt: (a, b) => time(a.createdAt) - time(b.createdAt),
    priority: (a, b) => a.priority - b.priority,
    title: (a, b) => a.title.localeCompare(b.title)
}

export const sortTasks = (tasks: Task[], sort: SortOption) =>
    [...tasks].sort((a, b) => comparators[sort](a, b) || comparePosition(a, b));

export const sortByCompletion = (tasks: Task[]) =>
    [...tasks].sort((a, b) => time(b.completedAt) - time(a.completedAt));