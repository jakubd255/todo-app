"use client";

import DatePicker from "@/components/kit/form/date-picker";
import { Field } from "@/components/kit/form/fields";
import PrioritySelect from "@/components/kit/form/priority-select";
import ProjectSelect from "@/components/kit/form/project-select";
import { Separator } from "@/components/ui/separator";
import { Task } from "@/db/schema/tasks";
import useTaskActions from "@/lib/hooks/use-task-actions";
import { cn } from "@/lib/utils/cn";

export default function TaskProperties({task}: {task: Task}) {
    const {updateTaskDate, updateTaskProject, updateTaskPriority} = useTaskActions();

    return(
        <aside
            className={cn(
                "flex flex-col gap-3 shrink-0 border-t bg-muted/40 p-4",
                "sm:w-60 sm:border-t-0 sm:border-l sm:overflow-y-auto",
                "[&_button]:w-full [&_button]:border-0 [&_button]:shadow-none",
                "[&_button]:bg-transparent dark:[&_button]:bg-transparent",
                "[&_button:hover]:bg-muted dark:[&_button:hover]:bg-muted"
            )}
        >
            <Field label="Project" name="project">
                <ProjectSelect
                    value={task.projectId ?? ""}
                    onValueChange={projectId => updateTaskProject(task, projectId)}
                    disabled={!!task.completedAt}
                />
            </Field>
            <Separator/>
            <Field label="Date" name="date">
                <DatePicker
                    value={task.dueDate ?? ""}
                    onValueChange={date => updateTaskDate(task, date)}
                    disabled={!!task.completedAt}
                />
            </Field>
            <Separator/>
            <Field label="Priority" name="priority">
                <PrioritySelect
                    value={String(task.priority)}
                    onValueChange={priority => updateTaskPriority(task, Number(priority))}
                    disabled={!!task.completedAt}
                />
            </Field>
        </aside>
    );
}