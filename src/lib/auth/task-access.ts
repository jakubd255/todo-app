import "server-only";
import { getTaskAccess, getTaskAccessMany } from "@/db/queries/tasks";
import { canOnResource, hasWorkspacePermission, TaskResourcePermission } from "./workspace-permissions";
import { getProjectAccess } from "@/db/queries/projects";

type Access = NonNullable<Awaited<ReturnType<typeof getTaskAccess>>>;

const isAllowed = ({task, role}: Access, userId: string, permission: TaskResourcePermission) => {
    // Inbox: only author, no roles
    if(!task.projectId) return task.createdBy === userId;

    return !!role && canOnResource(role, permission, task, userId);
}

const canCreateIn = async (userId: string, projectId: string | null) => {
    if(!projectId) return true; // Inbox

    const target = await getProjectAccess(userId, projectId);
    return !!target && hasWorkspacePermission(target.role, "task:create");
}

export const getTaskPermission = async (
    userId: string, 
    taskId: string, 
    permission: TaskResourcePermission
) => {
    const access = await getTaskAccess(userId, taskId);
    return access && isAllowed(access, userId, permission) ? access.task : null;
}

export const getTaskPermissions = async (
    userId: string,
    ids: string[],
    permission: TaskResourcePermission
) => {
    const rows = await getTaskAccessMany(userId, ids);
    if(rows.length !== new Set(ids).size) return null;
    if(!rows.every(row => isAllowed(row, userId, permission))) return null;

    return rows.map(row => row.task);
}

export const canMoveTask = async (userId: string, taskId: string, targetProjectId: string | null) => {
    const source = await getTaskAccess(userId, taskId);
    if(!source || source.task.projectId === targetProjectId) return false;

    return isAllowed(source, userId, "task:move") && canCreateIn(userId, targetProjectId);
}

export const canMoveTasks = async (userId: string, ids: string[], targetProjectIds: (string | null)[]) => {
    if(!ids.length) return true;
    if(!await getTaskPermissions(userId, ids, "task:move")) return false;

    const results = await Promise.all([...new Set(targetProjectIds)].map(id => canCreateIn(userId, id)));
    return results.every(Boolean);
}