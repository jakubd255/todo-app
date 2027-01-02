"use client";

import { useTasks } from "@/components/providers/tasks-provider";
import TaskDoneCheckbox from "./task-done-checkbox";
import { cn } from "@/lib/utils/cn";
import useDocumentTitle from "@/lib/hooks/use-document-title";
import TaskProperties from "./task-properties";

export default function TaskDetails({id}: {id: string}) {
    const {tasks} = useTasks();
    const task = tasks.find(t => t.id === id);
    useDocumentTitle(task?.title);

    return(
        <div className="flex flex-col flex-1 min-h-0">
            {task ? (
                <div className="flex flex-col flex-1 min-h-0 overflow-y-auto sm:flex-row sm:overflow-hidden">
                    <div className="flex flex-1 min-w-0 gap-3 p-4 sm:overflow-y-auto">
                        <div className="flex h-7 items-center">
                            <TaskDoneCheckbox task={task}/>
                        </div>
                        <div className="flex flex-col flex-1 min-w-0 gap-2 wrap-break-word">
                            <h1 className={cn("text-lg font-semibold", task.completedAt && "line-through text-muted-foreground")}>
                                {task.title}
                            </h1>
                            {task.description && (
                                <p className="whitespace-pre-line text-sm text-muted-foreground">
                                    {task.description}
                                </p>
                            )}
                        </div>
                    </div>
                    <TaskProperties task={task}/>
                </div>
            ) : (
                <p className="p-4 text-muted-foreground">
                    Task not found
                </p>
            )}
        </div>
    );
}