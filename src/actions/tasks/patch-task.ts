"use server";

import { updateTask } from "@/db/queries/tasks";
import { requireAuth } from "@/lib/auth/session";
import { canMoveTask, getTaskPermission } from "@/lib/auth/task-access";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { PatchTask, patchTaskSchema } from "@/lib/validation/task";

export default async function patchTaskAction(data: PatchTask) {
    const {user} = await requireAuth();

    const parsed = patchTaskSchema.safeParse(data);
    if(!parsed.success) {
        return actionFailure().message("Invalid data").build();
    }

    const {id, ...fields} = parsed.data;

    const task = await getTaskPermission(user.id, id, "task:update");
    if(!task) {
        return actionFailure().message("You don't have permission").build();
    }

    if(fields.projectId !== undefined && task.projectId !== fields.projectId) {
        const canMove = await canMoveTask(user.id, id, fields.projectId);
        if(!canMove) {
            return actionFailure().message("You don't have permission").build();
        }
    }

    await updateTask(id, fields);

    return actionSuccess().build();
}