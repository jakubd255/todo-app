"use client";

import { useTasks } from "@/components/providers/tasks-provider";
import { inboxTasks, projectTasks } from "@/lib/utils/task-filters";
import TaskList from "./task-list";
import AddTask from "./add-task";

export default function ProjectTaskList({projectId = ""}: {projectId: string}) {
    const {tasks, moveTaskUp, moveTaskDown} = useTasks();

    const list = !projectId ? inboxTasks(tasks) : projectTasks(tasks, projectId);

    return(
        <div className="flex flex-col gap-5 w-full">
            <TaskList
                tasks={list}
                onMoveUp={moveTaskUp}
                onMoveDown={moveTaskDown}
            />
            <AddTask projectId={projectId}/>
        </div>
    );
}