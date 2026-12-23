"use server";

import { deleteProjectById } from "@/db/queries/projects";
import { getProjectPermission } from "@/lib/auth/project-access";
import { requireAuth } from "@/lib/auth/session";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";

export default async function deleteProjectAction(id: string) {
    const {user} = await requireAuth();

    const project = await getProjectPermission(user.id, id, "project:delete")
    if(!project) {
        return actionFailure().message("You don't have permission").build();
    }

    await deleteProjectById(id);

    return actionSuccess().build();
}