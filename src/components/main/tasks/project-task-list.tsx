"use client";

import { useTasks } from "@/components/providers/tasks-provider";
import { inboxTasks, projectTasks } from "@/lib/utils/task-filters";
import TaskList from "./task-list";
import AddTask from "./add-task";
import { Task } from "@/db/schema/tasks";

interface Props {
    projectId: string
    showCompleted?: boolean;
}

const isOpen = (task: Task) => !task.completedAt;
const always = () => true;

export default function ProjectTaskList({projectId = "", showCompleted}: Props) {
    const {tasks, moveTaskUp, moveTaskDown} = useTasks();

    const list = !projectId
        ? inboxTasks(tasks, showCompleted)
        : projectTasks(tasks, projectId, showCompleted);

    const isVisible = showCompleted ? always : isOpen;

    return(
        <div className="flex flex-col gap-5 w-full">
            <TaskList
                tasks={list}
                onMoveUp={id => moveTaskUp(id, isVisible)}
                onMoveDown={id => moveTaskDown(id, isVisible)}
            />
            <AddTask projectId={projectId}/>
        </div>
    );
}