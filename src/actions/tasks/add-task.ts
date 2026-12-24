"use server";

import { getProjectAccess } from "@/db/queries/projects";
import { createTask } from "@/db/queries/tasks";
import { requireAuth } from "@/lib/auth/session";
import { hasWorkspacePermission } from "@/lib/auth/workspace-permissions";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { parseFormData } from "@/lib/utils/form-data-parser";
import { addTaskSchema } from "@/lib/validation/task";

export default async function addTaskAction(_: unknown, data: FormData) {
    const {user} = await requireAuth();

    const validationResult = parseFormData(addTaskSchema, data);
    if(!validationResult.success) {
        return actionFailure(validationResult.errors).build();
    }

    const {projectId, ...fields} = validationResult.data;

    if(projectId) {
        const access = await getProjectAccess(user.id, projectId);
        if(!access || !hasWorkspacePermission(access.role, "task:create")) {
            return actionFailure().message("You don't have permission").build();
        }
    }

    const task = await createTask({...fields, projectId, createdBy: user.id});

    return actionSuccess().data({task}).build();
}