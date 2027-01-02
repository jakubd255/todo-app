"use server";

import { setTasksCompleted } from "@/db/queries/tasks";
import { requireAuth } from "@/lib/auth/session";
import { getTaskPermissions } from "@/lib/auth/task-access";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";

export default async function completeTasksAction(ids: string[], done: boolean) {
    const {user} = await requireAuth();

    if(!await getTaskPermissions(user.id, ids, "task:update")) {
        return actionFailure().message("You don't have permission").build();
    }

    await setTasksCompleted(ids, done);
    return actionSuccess().build();
}