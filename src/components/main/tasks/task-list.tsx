"use client";

import TaskCard from "./task-card";
import { Task } from "@/db/schema/tasks";

interface Props {
    tasks: Task[];
    title?: string;
    showProjects?: boolean;
    onMoveUp?: (id: string) => void;
    onMoveDown?: (id: string) => void;
}

export default function TaskList({tasks, title, showProjects, onMoveUp, onMoveDown}: Props) {
    if(!tasks.length) return null;
    
    return(
        <section className="flex flex-col">
            {title && (
                <h2 className="text-sm font-semibold mb-1">
                    {title}
                </h2>
            )}
            <div className="flex flex-col gap-2 w-full">
                {tasks.map((task, index) => (
                    <TaskCard task={task}
                        isFirst={index === 0}
                        isLast={index === tasks.length - 1}
                        onMoveUp={onMoveUp}
                        onMoveDown={onMoveDown}
                        key={task.id}
                        showProject={showProjects}
                    />
                ))}
            </div>
        </section>
    );
}