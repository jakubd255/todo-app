"use server";

import { updateTaskPosition } from "@/db/queries/tasks";
import { getTaskPermission } from "@/lib/auth/task-access";
import { requireAuth } from "@/lib/auth/session";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { isValidPosition } from "@/lib/utils/position";

export default async function moveTaskAction(id: string, position: string) {
    const {user} = await requireAuth();

    const task = await getTaskPermission(user.id, id, "task:reorder");
    if(!task || !isValidPosition(position)) {
        return actionFailure().message("You don't have permission").build();
    }

    const updated = await updateTaskPosition(id, position);
    if(!updated) {
        return actionFailure().message("Task not found").build();
    }

    return actionSuccess().build();
}