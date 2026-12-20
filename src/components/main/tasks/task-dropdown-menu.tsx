"use client";

import ActionsMenu, { MenuEntry } from "@/components/kit/actions-menu";
import { Task } from "@/db/schema/tasks";
import { MoveDown, MoveUp, SquarePen, Trash2, CopyPlus } from "lucide-react";
import DeleteTaskDialog from "./delete-task-dialog";
import TaskFormDialog from "./task-form-dialog";

export interface TaskDropdownMenuProps {
    task: Task;
    isFirst: boolean;
    isLast: boolean;
    onMoveUp?: (id: string) => void;
    onMoveDown?: (id: string) => void;
    onDuplicate: (id: string) => void;
}

export default function TaskDropdownMenu({task, isFirst, isLast, onMoveUp, onMoveDown, onDuplicate}: TaskDropdownMenuProps) {    
    const entries: MenuEntry[] = [
        {
            icon: MoveUp,
            label: "Move task up",
            onSelect: () => onMoveUp?.(task.id),
            disabled: isFirst || !onMoveUp
        },
        {
            icon: MoveDown,
            label: "Move task down",
            onSelect: () => onMoveDown?.(task.id),
            disabled: isLast || !onMoveDown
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
            onSelect: () => onDuplicate(task.id)
        },
        {
            icon: Trash2,
            label: "Delete task",
            destructive: true,
            dialog: <DeleteTaskDialog task={task}/>
        }
    ];

    return(
        <ActionsMenu entries={entries} triggerClassName="w-7 h-7"/>
    );
}