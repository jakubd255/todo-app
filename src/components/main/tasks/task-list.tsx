"use client";

import { useTasks } from "@/components/providers/tasks-provider";
import EmptyTasksState from "./empty-task-state";
import TaskCard from "./task-card";
import { Task } from "@/db/schema/tasks";
import { useCallback } from "react";
import { positionAfter } from "@/lib/utils/position";
import { toast } from "sonner";
import duplicateTaskAction from "@/actions/tasks/duplicate-task";

interface Props {
    tasks: Task[];
    title?: string;
    showProjects?: boolean;
    hideDate?: boolean;
    onMoveUp?: (id: string) => void;
    onMoveDown?: (id: string) => void;
    hideEmpty?: boolean;
}

export default function TaskList({tasks, title, showProjects, hideDate, onMoveUp, onMoveDown, hideEmpty}: Props) {
    const {tasks: allTasks, addTask} = useTasks();

    const duplicateTask = useCallback(async (id: string) => {
        const task = allTasks.find(t => t.id === id);
        if(!task) return;

        const siblings = allTasks.filter(t => t.projectId === task.projectId);
        const position = positionAfter(siblings, id);
        if(!position) return toast.error("Could not duplicate the task");

        const result = await duplicateTaskAction(id, position);
        if(!result.success) return toast.error("Could not duplicate the task");

        addTask(result.task);
    }, [allTasks, addTask]);

    if(!tasks.length && hideEmpty) return null;
    if(!tasks.length) return(<EmptyTasksState/>);
    
    return(
        <section className="flex flex-col">
            {title && (
                <h2 className="text-sm font-semibold mb-1">
                    {title}
                </h2>
            )}
            <div className="flex flex-col gap-2 w-full">
                {tasks.map((task, index) => (
                    <TaskCard
                        task={task}
                        isFirst={index === 0}
                        isLast={index === tasks.length - 1}
                        onMoveUp={onMoveUp}
                        onMoveDown={onMoveDown}
                        onDuplicate={duplicateTask}
                        showProject={showProjects}
                        hideDate={hideDate}
                        key={task.id}
                    />
                ))}
            </div>
        </section>
    );
}