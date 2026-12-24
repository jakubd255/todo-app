"use server";

import { updateTask } from "@/db/queries/tasks";
import { canMoveTask, getTaskPermission } from "@/lib/auth/task-access";
import { requireAuth } from "@/lib/auth/session";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { parseFormData } from "@/lib/utils/form-data-parser";
import { updateTaskSchema } from "@/lib/validation/task";

export default async function updateTaskAction(_: unknown, data: FormData) {
    const {user} = await requireAuth();

    const validationResult = parseFormData(updateTaskSchema, data);
    if(!validationResult.success) {
        return actionFailure(validationResult.errors).build();
    }

    const {id, ...fields} = validationResult.data;

    const task = await getTaskPermission(user.id, id, "task:update");
    if(!task) {
        return actionFailure().message("You don't have permission").build();
    }
    
    if(task.projectId !== fields.projectId) {
        const canMove = await canMoveTask(user.id, id, fields.projectId);
        if(!canMove) {
            return actionFailure().message("You don't have permission").build();
        }
    }

    await updateTask(id, fields);

    return actionSuccess().build();
}