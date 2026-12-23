"use server";

import { createProject } from "@/db/queries/projects";
import { requireAuth } from "@/lib/auth/session";
import { hasWorkspacePermission } from "@/lib/auth/workspace-permissions";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { parseFormData } from "@/lib/utils/form-data-parser";
import { addProjectSchema } from "@/lib/validation/project";
import { getActiveWorkspace } from "@/service/workspace/active";

export default async function addProjectAction(_: unknown, data: FormData) {
    const {user} = await requireAuth();
    const {active} = await getActiveWorkspace(user.id);

    if(!hasWorkspacePermission(active.role, "project:create")) {
        return actionFailure().message("You don't have permission").build();
    }

    const validationResult = parseFormData(addProjectSchema, data);
    if(!validationResult.success) {
        return actionFailure(validationResult.errors).build();
    }

    const {name, description, color, position} = validationResult.data;

    const project = await createProject({
        name,
        description,
        color,
        workspaceId: active.id,
        position: position,
        createdBy: user.id
    });

    return actionSuccess().data({project}).build();
}