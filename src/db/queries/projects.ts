import { eq, and, sql, asc } from "drizzle-orm";
import db from "..";
import { Project, ProjectCreate, projects, ProjectUpdate } from "../schema/projects"
import { Executor, first, newId, one } from "../utils/helpers"
import { workspaceMembers } from "../schema";
import { duplicateTasks, getOpenTasksByProjectId } from "./tasks";

export const createProject = async (data: ProjectCreate, exec: Executor = db) => {
    const id = newId();

    return one(await exec
        .insert(projects)
        .values({id, ...data})
        .returning());
}

export const duplicateProject = async (project: Project, userId: string, position: string, exec: Executor = db) => {
    return one(await exec
        .insert(projects)
        .values({
            id: newId(),
            workspaceId: project.workspaceId,
            name: `Copy of ${project.name}`,
            color: project.color,
            createdBy: userId,
            position
        })
        .returning());
}

export const duplicateProjectAggregate = async (project: Project, userId: string, position: string) => {
    return db.transaction(async tx => {
        const copy = await duplicateProject(project, userId, position, tx);
        const source = await getOpenTasksByProjectId(project.id, tx);

        const copiedTasks = source.length
            ? await duplicateTasks(source.map(task => ({...task, projectId: copy.id})), userId, tx)
            : [];

        return {project: copy, tasks: copiedTasks};
    });
}

export const getProjectsByWorkspaceId = async (workspaceId: string, exec: Executor = db) => {
    return await exec
        .select()
        .from(projects)
        .where(eq(projects.workspaceId, workspaceId))
        .orderBy(sql`${projects.position} COLLATE "C"`, asc(projects.id));
}

export const getProjectAccess = async (userId: string, projectId: string, exec: Executor = db) => {
    return first(await exec
        .select({project: projects, role: workspaceMembers.role})
        .from(projects)
        .innerJoin(workspaceMembers, and(
            eq(workspaceMembers.workspaceId, projects.workspaceId),
            eq(workspaceMembers.userId, userId)
        ))
        .where(eq(projects.id, projectId)));
}

export const updateProject = async (id: string, data: ProjectUpdate, exec: Executor = db) => {
    return first(await exec
        .update(projects)
        .set(data)
        .where(eq(projects.id, id))
        .returning());
}

export const updateProjectPosition = async (id: string, position: string, exec: Executor = db) => {
    return first(await exec
        .update(projects)
        .set({position})
        .where(eq(projects.id, id))
        .returning({id: projects.id}));
}

export const deleteProjectById = async (id: string, exec: Executor = db) => {
    return first(await exec
        .delete(projects)
        .where(eq(projects.id, id))
        .returning());
}