"use client";

import deleteTaskAction from "@/actions/tasks/delete-task";
import ActionDialog from "@/components/kit/action-dialog";
import { useDialogControl } from "@/components/kit/dialog-launcher";
import { useTasks } from "@/components/providers/tasks-provider";
import { Task } from "@/db/schema/tasks";
import { useFormAction } from "@/lib/hooks/use-form-action";

export default function DeleteTaskDialog({task}: {task: Task}) {
    const {close} = useDialogControl();
    const {deleteTask} = useTasks();

    const onStart = () => {
        deleteTask(task.id);
        close();
    }

    const [_, action] = useFormAction(deleteTaskAction.bind(null, task.id), {onStart});

    return(
        <ActionDialog 
            title="Delete task"
            description={`This will permanently delete "${task.title}". This action cannot be undone.`}
            action={action}
            variant="destructive"
        />
    );
}