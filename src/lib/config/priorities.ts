export type TaskPriority = 1 | 2 | 3 | 4;

export interface PriorityConfig {
    value: TaskPriority;
    label: string;
    colorClass: string;
    fillClass: string;
    badgeClass: string;
}

export const TASK_PRIORITIES: PriorityConfig[] = [
    {
        value: 1,
        label: "Urgent",
        colorClass: "text-red-500",
        fillClass: "fill-red-500",
        badgeClass: "bg-red-500/10 text-red-500 border-red-500/20"
    },
    {
        value: 2,
        label: "High",
        colorClass: "text-orange-500",
        fillClass: "fill-orange-500",
        badgeClass: "bg-orange-500/10 text-orange-500 border-orange-500/20"
    },
    {
        value: 3,
        label: "Medium",
        colorClass: "text-blue-500",
        fillClass: "fill-blue-500",
        badgeClass: "bg-blue-500/10 text-blue-500 border-blue-500/20"
    },
    {
        value: 4,
        label: "Low",
        colorClass: "text-muted-foreground",
        fillClass: "fill-transparent",
        badgeClass: "bg-muted text-muted-foreground border-transparent"
    }
];

export const TASK_PRIORITIES_BY_VALUE: Record<TaskPriority, PriorityConfig> = {
    1: TASK_PRIORITIES[0],
    2: TASK_PRIORITIES[1],
    3: TASK_PRIORITIES[2],
    4: TASK_PRIORITIES[3],
}