import { Project } from "@/db/schema/projects";
import { Task } from "@/db/schema/tasks";

export const SEARCH_LIMIT = 8;

type Fields<T> = (item: T) => (string | null | undefined)[];

const rank = <T,>(item: T, q: string, fields: Fields<T>) => {
    let best = Infinity;

    fields(item).forEach((field, i) => {
        const index = field?.toLowerCase().indexOf(q) ?? -1;
        if(index === -1) return;
        best = Math.min(best, i * 2 + (index === 0 ? 0 : 1));
    });

    return best;
}

const match = <T,>(items: T[], query: string, fields: Fields<T>) => {
    const q = query.trim().toLowerCase();
    if(!q) return [];

    return items
        .map(item => ({item, rank: rank(item, q, fields)}))
        .filter(m => m.rank !== Infinity)
        .sort((a, b) => a.rank - b.rank)
        .map(m => m.item);
}

export const search = <T,>(items: T[], query: string, fields: Fields<T>, limit = SEARCH_LIMIT) => {
    const matches = match(items, query, fields);
    return {items: matches.slice(0, limit), total: matches.length};
}

const taskFields: Fields<Task> = task => [task.title, task.description];
const projectFields: Fields<Project> = project => [project.name];

export const searchProjects = (projects: Project[], query: string, limit?: number) =>
    search(projects, query, projectFields, limit);

export const searchTasks = (tasks: Task[], query: string, limit?: number) =>
    search(tasks, query, taskFields, limit);

export const searchOpenTasks = (tasks: Task[], query: string, limit?: number) =>
    search(tasks.filter(t => !t.completedAt), query, taskFields, limit);

export const countCompletedMatches = (tasks: Task[], query: string) =>
    match(tasks.filter(t => !!t.completedAt), query, taskFields).length;