import type { WorkspaceMember } from "@/db/schema/workspace-members";

export const WORKSPACE_PERMISSIONS = [
    "project:create",
    "project:update",
    "project:update:own",
    "project:delete",
    "project:delete:own",
    "project:reorder",
    "task:create",
    "task:update",
    "task:update:own",
    "task:delete",
    "task:delete:own",
    "task:reorder",
    "task:move",
    "task:move:own"
] as const;

export type WorkspaceRole = WorkspaceMember["role"];
export type WorkspacePermission = typeof WORKSPACE_PERMISSIONS[number];

export const WORKSPACE_ROLE_PERMISSIONS: Record<WorkspaceRole, WorkspacePermission[]> = {
    MEMBER: [
        "project:create",
        "project:update:own",
        "project:delete:own",
        "project:reorder",
        "task:create",
        "task:update",
        "task:delete:own",
        "task:reorder",
        "task:move:own"
    ],
    OWNER: [...WORKSPACE_PERMISSIONS]
}

export const hasWorkspacePermission = (role: WorkspaceRole, permission: WorkspacePermission): boolean => {
    return WORKSPACE_ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

export type ProjectResourcePermission = "project:create" | "project:update" | "project:delete" | "project:reorder";
export type TaskResourcePermission = "task:create" | "task:update" | "task:delete" | "task:reorder" | "task:move";

export const canOnResource = (
    role: WorkspaceRole,
    permission: ProjectResourcePermission | TaskResourcePermission,
    resource: {createdBy: string | null},
    userId: string
): boolean => {
    if(hasWorkspacePermission(role, permission)) return true;
    const own = `${permission}:own` as WorkspacePermission;
    return resource.createdBy === userId && hasWorkspacePermission(role, own);
}