"use server";

import { updateProject } from "@/db/queries/projects";
import { getProjectPermission } from "@/lib/auth/project-access";
import { requireAuth } from "@/lib/auth/session";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { parseFormData } from "@/lib/utils/form-data-parser";
import { updateProjectSchema } from "@/lib/validation/project";

export default async function updateProjectAction(_: unknown, data: FormData) {
    const {user} = await requireAuth();

    const validationResult = parseFormData(updateProjectSchema, data);
    if(!validationResult.success) {
        return actionFailure(validationResult.errors).build();
    }

    const {id, name, description, color} = validationResult.data;

    const project = await getProjectPermission(user.id, id, "project:update");
    if(!project) {
        return actionFailure().message("You don't have permission").build();
    }

    await updateProject(id, {name, description, color});

    return actionSuccess().data({project}).build();
}