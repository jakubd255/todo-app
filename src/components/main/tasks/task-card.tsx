import { cn } from "@/lib/utils/cn";
import TaskDateBadge from "./task-date-badge";
import TaskDoneCheckbox from "./task-done-checkbox";
import TaskDropdownMenu, { TaskDropdownMenuProps } from "./task-dropdown-menu";
import TaskPriorityBadge from "./task-priority-badge";
import TaskProjectBadge from "./task-project-badge";
import TaskCompletedBadge from "./task-complete-badge";
import Link from "next/link";

type Props = TaskDropdownMenuProps & {
    showProject?: boolean;
    hideDate?: boolean;
}

export default function TaskCard(props: Props) {
    const {task, showProject, hideDate} = props;

    return(
        <div className="group/task p-2 border rounded-lg flex gap-2 justify-between">
            <div>
                <TaskDoneCheckbox task={task}/>
            </div>
            <div className="flex-1 min-w-0 flex flex-col gap-1">
                <Link
                    href={`/task/${task.id}`}
                    className={cn(task.completedAt && "line-through text-muted-foreground")}
                    scroll={false}
                >
                    {task.title}
                </Link>
                {task.description && (
                    <p className="truncate text-muted-foreground text-sm">
                        {task.description}
                    </p>
                )}
                <div className="flex justify-between empty:hidden">
                    <div className="flex gap-2">
                        {task.completedAt && (
                            <TaskCompletedBadge completedAt={task.completedAt}/>
                        )}
                        <TaskPriorityBadge priority={task.priority} completed={!!task.completedAt}/>
                        {!hideDate && (
                            <TaskDateBadge task={task}/>
                        )}
                    </div>
                    {showProject && (
                        <TaskProjectBadge projectId={task.projectId}/>
                    )}
                </div>
            </div>
            <div>
                <TaskDropdownMenu {...props}/>
            </div>
        </div>
    );
}