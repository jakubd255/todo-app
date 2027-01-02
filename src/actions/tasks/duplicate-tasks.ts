"use server";

import { duplicateTasks } from "@/db/queries/tasks";
import { requireAuth } from "@/lib/auth/session";
import { getTaskPermissions } from "@/lib/auth/task-access";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { isValidPosition } from "@/lib/utils/position";

export default async function duplicateTasksAction(items: {id: string; position: string}[]) {
    const {user} = await requireAuth();

    const found = await getTaskPermissions(user.id, items.map(item => item.id), "task:create");
    if(!found || !items.every(item => isValidPosition(item.position))) {
        return actionFailure().message("You don't have permission").build();
    }

    const byId = new Map(found.map(task => [task.id, task]));
    const source = items.map(({id, position}) => ({...byId.get(id)!, position}));
    const copies = await duplicateTasks(source, user.id);

    return actionSuccess().data({tasks: copies}).build();
}