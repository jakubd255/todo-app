"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Task } from "@/db/schema/tasks";
import useTaskActions from "@/lib/hooks/use-task-actions";

export default function TaskDoneCheckbox({task}: {task: Task}) {
    const {setTaskDone} = useTaskActions();

    const toggle = async (done: boolean) => setTaskDone(task, done);

    return(
        <Checkbox
            className="cursor-pointer"
            checked={!!task.completedAt}
            onCheckedChange={toggle}
        />
    );
}