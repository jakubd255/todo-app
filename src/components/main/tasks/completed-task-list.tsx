"use client";

import { useTasks } from "@/components/providers/tasks-provider";
import TaskList from "./task-list";
import { completedTasks } from "@/lib/utils/task-filters";

export default function CompletedTaskList() {
    const {tasks} = useTasks();
    
    return(
        <div className="flex flex-col gap-5 w-full">
            <TaskList
                tasks={completedTasks(tasks)}
                showProjects
            />
        </div>
    );
}