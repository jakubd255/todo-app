"use server";

import { updateProjectPosition } from "@/db/queries/projects";
import { requireAuth } from "@/lib/auth/session";
import { hasWorkspacePermission } from "@/lib/auth/workspace-permissions";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { isValidPosition } from "@/lib/utils/position";
import { getActiveWorkspace } from "@/service/workspace/active";

export default async function moveProjectAction(id: string, position: string) {
    const {user} = await requireAuth();
    const {active} = await getActiveWorkspace(user.id);

    if(!hasWorkspacePermission(active.role, "project:reorder") || !isValidPosition(position)) {
        return actionFailure().message("You don't have permission").build();
    }

    if(!(await updateProjectPosition(id, position))) {
        return actionFailure().message("Project not found").build();
    }

    return actionSuccess().build();
}