"use server";

import { updateTasksBatch } from "@/db/queries/tasks";
import { requireAuth } from "@/lib/auth/session";
import { canMoveTasks, getTaskPermissions } from "@/lib/auth/task-access";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { PatchTask, patchTaskSchema } from "@/lib/validation/task";

export default async function patchTasksAction(data: PatchTask[]) {
    const {user} = await requireAuth();

    const parsed = patchTaskSchema.array().safeParse(data);
    if(!parsed.success) return actionFailure().message("Invalid data").build();
    if(!parsed.data.length) return actionSuccess().build();

    const found = await getTaskPermissions(user.id, parsed.data.map(item => item.id), "task:update");
    if(!found) return actionFailure().message("You don't have permission").build();

    const projectOf = new Map(found.map(task => [task.id, task.projectId]));
    const moves = parsed.data.flatMap(({id, projectId}) =>
        projectId !== undefined && projectId !== projectOf.get(id) ? [{id, projectId}] : []
    );

    if(moves.length && !await canMoveTasks(user.id, moves.map(m => m.id), moves.map(m => m.projectId))) {
        return actionFailure().message("You don't have permission").build();
    }

    await updateTasksBatch(parsed.data.map(({id, ...data}) => ({id, data})));

    return actionSuccess().build();
}