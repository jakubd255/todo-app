"use client";

import DatePicker from "@/components/kit/form/date-picker";
import { Field } from "@/components/kit/form/fields";
import PrioritySelect from "@/components/kit/form/priority-select";
import ProjectSelect from "@/components/kit/form/project-select";
import { Separator } from "@/components/ui/separator";
import { Task } from "@/db/schema/tasks";
import useTaskActions from "@/lib/hooks/use-task-actions";

export default function TaskProperties({task}: {task: Task}) {
    const {updateTaskDate, updateTaskProject, updateTaskPriority} = useTaskActions();

    return(
        <div className="flex flex-col gap-3 w-48 shrink-0 [&_button]:w-full">
            <Field label="Project" name="project">
                <ProjectSelect
                    value={task.projectId ?? ""}
                    onValueChange={projectId => updateTaskProject(task, projectId)}
                />
            </Field>
            <Separator/>
            <Field label="Date" name="date">
                <DatePicker
                    value={task.dueDate ?? ""}
                    onValueChange={date => updateTaskDate(task, date)}
                />
            </Field>
            <Separator/>
            <Field label="Priority" name="priority">
                <PrioritySelect
                    value={String(task.priority)}
                    onValueChange={priority => updateTaskPriority(task, Number(priority))}
                />
            </Field>
        </div>
    );
}