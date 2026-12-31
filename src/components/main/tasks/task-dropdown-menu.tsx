"use client";

import ActionsMenu, { MenuEntry } from "@/components/kit/actions-menu";
import { Task } from "@/db/schema/tasks";
import { MoveDown, MoveUp, SquarePen, Trash2, CopyPlus } from "lucide-react";
import DeleteTaskDialog from "./delete-task-dialog";
import TaskFormDialog from "./task-form-dialog";
import { cn } from "@/lib/utils/cn";
import useTaskActions from "@/lib/hooks/use-task-actions";
import { MoveToProject, QuickDate, QuickPriority } from "./task-quick-actions";
import { useViewOptions } from "@/components/providers/view-options-provider";
import { matchesFilters } from "@/lib/utils/view-filters";

export interface TaskDropdownMenuProps {
    task: Task;
    isFirst: boolean;
    isLast: boolean;
    movable?: boolean;
}

export default function TaskDropdownMenu({task, isFirst, isLast, movable}: TaskDropdownMenuProps) {    
    const {moveTaskUp, moveTaskDown, duplicateTask, updateTaskDate, updateTaskPriority, updateTaskProject} = useTaskActions();

    const {date, created, priorities} = useViewOptions();
    const isVisible = (t: Task) => !t.completedAt && matchesFilters(t, {date, created, priorities});
    
    const entries: MenuEntry[] = !task.completedAt ? [
        {
            icon: MoveUp,
            label: "Move up",
            onSelect: () => moveTaskUp(task, isVisible),
            disabled: isFirst || !movable
        },
        {
            icon: MoveDown,
            label: "Move down",
            onSelect: () => moveTaskDown(task, isVisible),
            disabled: isLast || !movable
        },
        {separator: true},
        {
            icon: SquarePen,
            label: "Edit",
            dialog: <TaskFormDialog task={task}/>
        },
        {separator: true},
        {
            key: "date",
            render: (close) => (
                <QuickDate
                    task={task}
                    onUpdate={({dueDate}) => {updateTaskDate(task, dueDate ?? null)}}
                    close={close}
                />
            )
        },
        {
            key: "priority",
            render: () => (
                <QuickPriority
                    task={task}
                    onUpdate={({priority}) => updateTaskPriority(task, priority ?? 4)}
                />
            )
        },
        {separator: true},
        {
            key: "project",
            render: (close) => (
                <MoveToProject
                    task={task}
                    onUpdate={({projectId}) => updateTaskProject(task, projectId ?? null)}
                    close={close}
                />
            )
        },
        {
            icon: CopyPlus,
            label: "Duplicate",
            onSelect: () => duplicateTask(task)
        },
        {separator: true},
        {
            icon: Trash2,
            label: "Delete",
            destructive: true,
            dialog: <DeleteTaskDialog task={task}/>
        }
    ] : [
        {
            icon: Trash2,
            label: "Delete",
            destructive: true,
            dialog: <DeleteTaskDialog task={task}/>
        }
    ];

    return(
        <ActionsMenu
            entries={entries}
            triggerClassName={cn(
                "size-7 cursor-pointer transition-opacity",
                "opacity-0 group-hover/task:opacity-100 focus-visible:opacity-100",
                "data-[state=open]:opacity-100 data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
                "[@media(hover:none)]:opacity-100"
            )}
        />
    );
}