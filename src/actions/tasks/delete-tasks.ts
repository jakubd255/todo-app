"use server";

import { deleteTasksByIds } from "@/db/queries/tasks";
import { requireAuth } from "@/lib/auth/session";
import { getTaskPermissions } from "@/lib/auth/task-access";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";

export default async function deleteTasksAction(ids: string[]) {
    const {user} = await requireAuth();

    if(!await getTaskPermissions(user.id, ids, "task:delete")) {
        return actionFailure().message("You don't have permission").build();
    }

    await deleteTasksByIds(ids);
    return actionSuccess().build();
}