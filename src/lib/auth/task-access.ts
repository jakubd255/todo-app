import "server-only";
import { getTaskAccess } from "@/db/queries/tasks";
import { canOnResource } from "./workspace-permissions";

export const getTaskPermission = async (
    userId: string,
    taskId: string,
    permission: "task:update" | "task:delete" | "task:reorder"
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