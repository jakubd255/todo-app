"use server";

import { deleteTaskById } from "@/db/queries/tasks";
import { getTaskPermission } from "@/lib/auth/task-access";
import { requireAuth } from "@/lib/auth/session";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";

export default async function deleteTaskAction(id: string) {
    const {user} = await requireAuth();

    const task = await getTaskPermission(user.id, id, "task:delete");
    if(!task) {
        return actionFailure().message("You don't have permission").build();
    }

    await deleteTaskById(id);

    return actionSuccess().build();
}