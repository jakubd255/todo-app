"use server";

import { duplicateProjectAggregate } from "@/db/queries/projects";
import { getProjectPermission } from "@/lib/auth/project-access";
import { requireAuth } from "@/lib/auth/session";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { isValidPosition } from "@/lib/utils/position";

export default async function duplicateProjectAction(id: string, position: string) {
    const {user} = await requireAuth();

    const project = await getProjectPermission(user.id, id, "project:create");
    if(!project || !isValidPosition(position)) {
        return actionFailure().message("You don't have permission").build();
    }

    const result = await duplicateProjectAggregate(project, user.id, position);
    return actionSuccess().data(result).build();
}