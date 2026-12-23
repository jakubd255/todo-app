"use client";

import completeTaskAction from "@/actions/tasks/complete-task";
import { useTasks } from "@/components/providers/tasks-provider";
import { Checkbox } from "@/components/ui/checkbox";
import { Task } from "@/db/schema/tasks";
import { toast } from "sonner";

export default function TaskDoneCheckbox({task}: {task: Task}) {
    const {updateTask} = useTasks();

    const toggle = async (done: boolean) => {
        updateTask(task.id, {completedAt: done ? new Date() : null});

        if(done) {
            toast("Task completed", {
                description: task.title,
                position: "bottom-left",
                closeButton: true,
                action: {
                    label: "Undo", 
                    onClick: () => toggle(false)
                }
            });
        }

        const result = await completeTaskAction(task.id, done);
        if(!result.success) {
            updateTask(task.id, {completedAt: done ? null : (task.completedAt ?? new Date())});
            toast.error("Could not update the task");
        }
    }

    return(
        <Checkbox
            className="cursor-pointer"
            checked={!!task.completedAt}
            onCheckedChange={toggle}
        />
    );
}