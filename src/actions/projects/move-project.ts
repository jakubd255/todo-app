"use server";

import { updateProjectPosition } from "@/db/queries/projects";
import { getProjectPermission } from "@/lib/auth/project-access";
import { requireAuth } from "@/lib/auth/session";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { isValidPosition } from "@/lib/utils/position";

export default async function moveProjectAction(id: string, position: string) {
    const {user} = await requireAuth();
    
    const project = await getProjectPermission(user.id, id, "project:reorder");
    if(!project || !isValidPosition(position)) {
        return actionFailure().message("You don't have permission").build();
    }

    const updated = await updateProjectPosition(id, position)
    if(!updated) {
        return actionFailure().message("Project not found").build();
    }

    return actionSuccess().build();
}