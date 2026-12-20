"use client";

import ActionsMenu, { MenuEntry } from "@/components/kit/actions-menu";
import { Task } from "@/db/schema/tasks";
import { MoveDown, MoveUp, SquarePen, Trash2, CopyPlus } from "lucide-react";
import DeleteTaskDialog from "./delete-task-dialog";
import TaskFormDialog from "./task-form-dialog";
import { useTasks } from "@/components/providers/tasks-provider";
import { positionAfter } from "@/lib/utils/position";
import { toast } from "sonner";
import duplicateTaskAction from "@/actions/tasks/duplicate-task";

export interface TaskDropdownMenuProps {
    task: Task;
    isFirst: boolean;
    isLast: boolean;
    onMoveUp?: (id: string) => void;
    onMoveDown?: (id: string) => void;
}

export default function TaskDropdownMenu({task, isFirst, isLast, onMoveUp, onMoveDown}: TaskDropdownMenuProps) {
    const {tasks, addTask} = useTasks();

    const duplicate = async () => {
        const siblings = tasks.filter(t => t.projectId === task.projectId);
        const position = positionAfter(siblings, task.id);
        if(!position) return toast.error("Could not duplicate the task");

        const result = await duplicateTaskAction(task.id, position);
        if(!result.success) return toast.error("Could not duplicate the task");

        addTask(result.task);
    }
    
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
            onSelect: duplicate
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