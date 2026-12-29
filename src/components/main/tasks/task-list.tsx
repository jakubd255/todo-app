"use client";

import EmptyTasksState from "./empty-task-state";
import TaskCard from "./task-card";
import { Task } from "@/db/schema/tasks";
import useTaskActions from "@/lib/hooks/use-task-actions";

interface Props {
    tasks: Task[];
    title?: string;
    showProjects?: boolean;
    hideDate?: boolean;
    movable?: boolean;
    hideEmpty?: boolean;
}

export default function TaskList({tasks, title, showProjects, hideDate, movable, hideEmpty}: Props) {
    const {duplicateTask} = useTaskActions();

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
                        showProject={showProjects}
                        hideDate={hideDate}
                        movable={movable}
                        key={task.id}
                    />
                ))}
            </div>
        </section>
    );
}