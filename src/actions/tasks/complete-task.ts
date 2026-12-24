"use server";

import { setTaskCompleted } from "@/db/queries/tasks";
import { requireAuth } from "@/lib/auth/session";
import { getTaskPermission } from "@/lib/auth/task-access";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";

export default async function completeTaskAction(id: string, done: boolean) {
    const {user} = await requireAuth();

    const task = await getTaskPermission(user.id, id, "task:update");
    if(!task) {
        return actionFailure().message("You don't have permission").build();
    }

    await setTaskCompleted(id, done);

    return actionSuccess().build();
}