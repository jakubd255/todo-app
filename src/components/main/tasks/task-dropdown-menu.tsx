"use client";

import ActionsMenu, { MenuEntry } from "@/components/kit/actions-menu";
import { Task } from "@/db/schema/tasks";
import { MoveDown, MoveUp, SquarePen, Trash2, CopyPlus } from "lucide-react";
import DeleteTaskDialog from "./delete-task-dialog";
import TaskFormDialog from "./task-form-dialog";
import { cn } from "@/lib/utils/cn";
import useTaskActions from "@/lib/hooks/use-task-actions";

const isOpen = (task: Task) => !task.completedAt;

export interface TaskDropdownMenuProps {
    task: Task;
    isFirst: boolean;
    isLast: boolean;
    movable?: boolean;
}

export default function TaskDropdownMenu({task, isFirst, isLast, movable}: TaskDropdownMenuProps) {
    const {moveTaskUp, moveTaskDown, duplicateTask} = useTaskActions();
    
    const entries: MenuEntry[] = !task.completedAt ? [
        {
            icon: MoveUp,
            label: "Move task up",
            onSelect: () => moveTaskUp(task, isOpen),
            disabled: isFirst || !movable
        },
        {
            icon: MoveDown,
            label: "Move task down",
            onSelect: () => moveTaskDown(task, isOpen),
            disabled: isLast || !movable
        },
        {separator: true},
        {
            icon: SquarePen,
            label: "Edit task",
            dialog: <TaskFormDialog task={task}/>
        },
        {
            icon: CopyPlus,
            label: "Duplicate task",
            onSelect: () => duplicateTask(task)
        },
        {
            icon: Trash2,
            label: "Delete task",
            destructive: true,
            dialog: <DeleteTaskDialog task={task}/>
        }
    ] : [
        {
            icon: Trash2,
            label: "Delete task",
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