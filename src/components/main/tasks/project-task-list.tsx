"use client";

import { useTasks } from "@/components/providers/tasks-provider";
import { inboxTasks, projectTasks } from "@/lib/utils/task-filters";
import TaskList from "./task-list";
import AddTask from "./add-task";
import { Task } from "@/db/schema/tasks";
import { useViewOptions } from "@/components/providers/view-options-provider";
import { matchesFilters, sortByCompletion, sortTasks } from "@/lib/utils/view-filters";

const isOpen = (task: Task) => !task.completedAt;
const isCompleted = (task: Task) => !!task.completedAt;

export default function ProjectTaskList({projectId = ""}: {projectId: string}) {
    const {tasks} = useTasks();
    const {showCompleted, sort, date, created, priorities} = useViewOptions();

    const list = (!projectId
        ? inboxTasks(tasks, showCompleted)
        : projectTasks(tasks, projectId, showCompleted)
    ).filter(task => matchesFilters(task, {date, created, priorities}));

    const openTasks = sortTasks(list.filter(isOpen), sort);
    const completedTasks = showCompleted ? sortByCompletion(list.filter(isCompleted)) : [];

    return(
        <div className="flex flex-col gap-5 w-full">
            <TaskList
                tasks={openTasks}
                movable={sort === "manual"}
            />
            <AddTask projectId={projectId}/>
            {showCompleted && completedTasks.length > 0 && (
                <TaskList
                    title="Completed"
                    tasks={completedTasks}
                    hideEmpty
                />
            )}
        </div>
    );
}