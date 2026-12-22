"use client";

import { useTasks } from "@/components/providers/tasks-provider";
import { inboxTasks, projectTasks } from "@/lib/utils/task-filters";
import TaskList from "./task-list";
import AddTask from "./add-task";
import { Task } from "@/db/schema/tasks";
import { useViewOptions } from "@/components/providers/view-options-provider";

const isOpen = (task: Task) => !task.completedAt;
const isCompleted = (task: Task) => !!task.completedAt;

export default function ProjectTaskList({projectId = ""}: {projectId: string}) {
    const {tasks, moveTaskUp, moveTaskDown} = useTasks();
    const {showCompleted} = useViewOptions();

    const list = !projectId
        ? inboxTasks(tasks, showCompleted)
        : projectTasks(tasks, projectId, showCompleted);

    const openTasks = list.filter(isOpen);
    const completedTasks = showCompleted ? list.filter(isCompleted) : [];

    return(
        <div className="flex flex-col gap-5 w-full">
            <TaskList
                tasks={openTasks}
                onMoveUp={id => moveTaskUp(id, isOpen)}
                onMoveDown={id => moveTaskDown(id, isOpen)}
            />
            <AddTask projectId={projectId}/>
            {showCompleted && completedTasks.length > 0 && (
                <TaskList
                    title="Completed"
                    tasks={completedTasks}
                    onMoveUp={(id) => moveTaskUp(id, isCompleted)}
                    onMoveDown={(id) => moveTaskDown(id, isCompleted)}
                    hideEmpty
                />
            )}
        </div>
    );
}