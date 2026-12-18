"use client";

import { useTasks } from "@/components/providers/tasks-provider";
import TaskCard from "./task-card";

export default function TaskList() {
    const {tasks, moveTaskUp, moveTaskDown} = useTasks();

    return(
        <div className="flex flex-col gap-2 w-full">
            {tasks.map((task, index) => (
                <TaskCard task={task}
                    isFirst={index === 0}
                    isLast={index === tasks.length - 1}
                    onMoveUp={moveTaskUp}
                    onMoveDown={moveTaskDown}
                    key={task.id}
                />
            ))}
        </div>
    );
}