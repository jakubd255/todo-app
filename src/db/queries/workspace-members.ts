import { eq } from "drizzle-orm";
import db from "..";
import { WorkspaceMemberCreate, workspaceMembers } from "../schema/workspace-members";
import { Executor, one } from "../utils/helpers";

export const createWorkspaceMember = async (data: WorkspaceMemberCreate, exec: Executor = db) => {
    return one(await exec
        .insert(workspaceMembers)
        .values({...data})
        .returning())
}

export const getWorkspaceMembersByWorkspaceId = (workspaceId: string, exec: Executor = db) => {
    return exec.query.workspaceMembers.findMany({
        where: eq(workspaceMembers.workspaceId, workspaceId),
        with: {user: true}
    });
}