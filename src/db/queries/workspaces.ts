import { getTableColumns, eq, desc, asc } from "drizzle-orm";
import db from "..";
import { WorkspaceCreate, workspaces } from "../schema/workspaces";
import { Executor, newId, one } from "../utils/helpers";
import { workspaceMembers } from "../schema";
import { createWorkspaceMember } from "./workspace-members";

export const createWorkspace = async (data: WorkspaceCreate, exec: Executor = db) => {
    const id = newId();

    return one(await exec
        .insert(workspaces)
        .values({id, ...data})
        .returning());
}

export const createPersonalWorkspace = async (userId: string, exec: Executor = db) => {
    const workspace = await createWorkspace({
        name: "Personal workspace",
        isPersonal: true
    }, exec);
    await createWorkspaceMember({
        workspaceId: workspace.id,
        role: "OWNER",
        userId
    }, exec);
    return workspace;
}

export const createWorkspaceAggregate = async (data: WorkspaceCreate, userId: string) => {
    return db.transaction(async tx => {
        const workspace = await createWorkspace(data, tx);
        await createWorkspaceMember({
            workspaceId: workspace.id,
            role: "OWNER",
            userId
        }, tx);
        return workspace;
    });
}

export const getWorkspacesByUserId = async (userId: string, exec: Executor = db) => {
    return await exec
        .select({
            ...getTableColumns(workspaces), 
            role: workspaceMembers.role
        })
        .from(workspaceMembers)
        .innerJoin(workspaces, eq(workspaces.id, workspaceMembers.workspaceId))
        .where(eq(workspaceMembers.userId, userId))
        .orderBy(desc(workspaces.isPersonal), asc(workspaces.createdAt));
}