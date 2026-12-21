"use client";

import addTaskAction from "@/actions/tasks/add-task";
import updateTaskAction from "@/actions/tasks/update-task";
import ActionDialog from "@/components/kit/action-dialog";
import { useDialogControl } from "@/components/kit/dialog-launcher";
import { DatePickerField, PriorityField, ProjectSelectField, TextareaField, TextField } from "@/components/kit/form/fields";
import { FieldGroup } from "@/components/kit/form/form";
import { useTasks } from "@/components/providers/tasks-provider";
import { Task } from "@/db/schema/tasks";
import { useFormAction } from "@/lib/hooks/use-form-action";
import { useFormValues } from "@/lib/hooks/use-form-values";
import { positionAtEnd } from "@/lib/utils/position";
import { useState } from "react";

interface Props {
    task?: Task;
    projectId?: string;
    dueDate?: string;
}

export default function TaskFormDialog({task, projectId = "", dueDate = ""}: Props) {
    const {close} = useDialogControl();
    const {tasks, addTask, updateTask, deleteTask} = useTasks();

    const {values, bind} = useFormValues({
        title: task?.title ?? "",
        description: task?.description ?? "",
        dueDate: task?.dueDate ?? dueDate,
        priority: task ? String(task.priority) : "4",
        projectId: task?.projectId ?? projectId
    });
    const position = positionAtEnd(tasks);
    const [newId] = useState(() => crypto.randomUUID());

    const [_, action, pending] = useFormAction(task ? updateTaskAction : addTaskAction, {
        onStart: () => {
            const data = {
                title: values.title,
                description: values.description,
                dueDate: values.dueDate || null,
                priority: Number(values.priority)
            }

            if(task) updateTask(task.id, data);
            else {
                addTask({
                    ...data,
                    id: newId,
                    position,
                    projectId: values.projectId || null,
                    createdAt: new Date(),
                    createdBy: null,
                    completedAt: null
                });
            }
            
            close();
        },
        onError: () => {
            if(task) updateTask(task.id, task);
            else deleteTask(newId);
        }
    });

    return(
        <ActionDialog 
            title={task ? "Edit task" : "Add task"}
            action={action}
            pending={pending}
        >
            <FieldGroup>
                <TextField label="Title" {...bind("title")}/>
                <TextareaField label="Description" {...bind("description")}/>
                <div className="flex gap-2 w-full">
                    {!task && (
                        <ProjectSelectField label="Project" {...bind("projectId")}/>
                    )}
                    <PriorityField label="Priority" {...bind("priority")}/>
                    <DatePickerField label="Date" {...bind("dueDate")}/>
                </div>
                <input type="hidden" name="id" value={task?.id ?? newId}/>
                {!task && (
                    <input type="hidden" name="position" value={position} hidden/>
                )}
            </FieldGroup>
        </ActionDialog>
    );
}