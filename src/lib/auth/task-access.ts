import "server-only";
import { getTaskAccess } from "@/db/queries/tasks";
import { canOnResource, hasWorkspacePermission, TaskResourcePermission } from "./workspace-permissions";
import { getProjectAccess } from "@/db/queries/projects";

export const getTaskPermission = async (
    userId: string,
    taskId: string,
    permission: TaskResourcePermission
) => {
    const access = await getTaskAccess(userId, taskId);
    if(!access) return null;

    const {task, role} = access;

    //Inbox: only author, no roles
    if(!task.projectId) return task.createdBy === userId ? task : null;

    //Task in project, and the user is not a member of the workspace
    if(!role) return null;

    return canOnResource(role, permission, task, userId) ? task : null;
}

export const canMoveTask = async (userId: string, taskId: string, targetProjectId: string | null) => {
    const source = await getTaskAccess(userId, taskId);

    if(!source) return false;

    const {task, role: sourceRole} = source;

    // Moving to the same project
    if(task.projectId === targetProjectId) return false;

    // Source: Inbox
    if(!task.projectId) {
        if(task.createdBy !== userId) return false;
    }
    // Source: Workspace
    else {
        if(!sourceRole) return false;
        if(!canOnResource(sourceRole, "task:move", task, userId)) return false;
    }

    // Target: Inbox
    if(!targetProjectId) return true;

    // Target: Workspace
    const target = await getProjectAccess(userId, targetProjectId);

    if(!target) return false;

    return hasWorkspacePermission(target.role, "task:create");
}