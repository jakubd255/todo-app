"use server";

import { duplicateTask } from "@/db/queries/tasks";
import { requireAuth } from "@/lib/auth/session";
import { getTaskPermission } from "@/lib/auth/task-access";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { isValidPosition } from "@/lib/utils/position";

export default async function duplicateTaskAction(id: string, position: string) {
    const {user} = await requireAuth();

    const task = await getTaskPermission(user.id, id, "task:create");
    if(!task || !isValidPosition(position)) {
        return actionFailure().message("You don't have permission").build();
    }

    const copy = await duplicateTask(task, user.id, position);
    return actionSuccess().data({task: copy}).build();
}