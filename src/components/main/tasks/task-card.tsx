import TaskDateBadge from "./task-date-badge";
import TaskDoneCheckbox from "./task-done-checkbox";
import TaskDropdownMenu, { TaskDropdownMenuProps } from "./task-dropdown-menu";
import TaskPriorityBadge from "./task-priority-badge";

export default function TaskCard(props: TaskDropdownMenuProps) {
    const {task} = props;

    return(
        <div className="p-2 border rounded-lg flex gap-2 justify-between">
            <div>
                <TaskDoneCheckbox task={task}/>
            </div>
            <div className="flex-1 flex flex-col gap-1">
                <span>
                    {task.title}
                </span>
                {task.description && (
                    <p className="py-0 whitespace-pre-line text-muted-foreground text-sm">
                        {task.description}
                    </p>
                )}
                <div className="flex gap-2 empty:hidden">
                    <TaskPriorityBadge priority={task.priority}/>
                    <TaskDateBadge task={task}/>
                </div>
            </div>
            <div>
                <TaskDropdownMenu {...props}/>
            </div>
        </div>
    );
}