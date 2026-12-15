import "server-only";
import { getProjectAccess } from "@/db/queries/projects";
import { canOnResource } from "./workspace-permissions";

export const getProjectPermission = async (
    userId: string,
    projectId: string,
    permission: "project:update" | "project:delete"
) => {
    const access = await getProjectAccess(userId, projectId);
    if(!access || !canOnResource(access.role, permission, access.project, userId)) return null;
    return access.project;
}