import { and, asc, eq, getTableColumns, inArray, isNull, or, sql } from "drizzle-orm";
import db from "..";
import { Task, TaskCreate, tasks, TaskUpdate } from "../schema/tasks";
import { Executor, first, newId, one } from "../utils/helpers";
import { projects, workspaceMembers } from "../schema";
import { batchUpdate } from "../utils/batch-update";

export const createTask = async (data: TaskCreate, exec: Executor = db) => {
    return one(await exec
        .insert(tasks)
        .values({...data})
        .returning());
}

export const duplicateTask = async (task: Task, userId: string, position: string, exec: Executor = db) => {
    const {id, createdAt, completedAt, ...fields} = task;

    return one(await exec
        .insert(tasks)
        .values({
            ...fields,
            id: newId(),
            createdBy: userId,
            position
        })
        .returning());
}

export const duplicateTasks = async (source: Task[], userId: string, exec: Executor = db) => {
    return await exec
        .insert(tasks)
        .values(source.map(({id, createdAt, completedAt, ...fields}) => ({
            ...fields,
            id: newId(),
            createdBy: userId
        })))
        .returning();
}

export const getVisibleTasks = async (userId: string, workspaceId: string, exec: Executor = db) => {
    return await exec
        .select(getTableColumns(tasks))
        .from(tasks)
        .leftJoin(projects, eq(projects.id, tasks.projectId))
        .where(or(
            and(isNull(tasks.projectId), eq(tasks.createdBy, userId)),
            eq(projects.workspaceId, workspaceId)
        ))
        .orderBy(sql`${tasks.position} COLLATE "C"`, asc(tasks.id));
}

export const getTaskAccess = async (userId: string, taskId: string, exec: Executor = db) => {
    return first(await exec
        .select({task: tasks, role: workspaceMembers.role})
        .from(tasks)
        .leftJoin(projects, eq(projects.id, tasks.projectId))
        .leftJoin(workspaceMembers, and(
            eq(workspaceMembers.workspaceId, projects.workspaceId),
            eq(workspaceMembers.userId, userId)
        ))
        .where(eq(tasks.id, taskId)));
}

export const getTaskAccessMany = async (userId: string, ids: string[], exec: Executor = db) => {
    return await exec
        .select({task: tasks, role: workspaceMembers.role})
        .from(tasks)
        .leftJoin(projects, eq(projects.id, tasks.projectId))
        .leftJoin(workspaceMembers, and(
            eq(workspaceMembers.workspaceId, projects.workspaceId),
            eq(workspaceMembers.userId, userId)
        ))
        .where(inArray(tasks.id, ids));
}

export const getOpenTasksByProjectId = async (projectId: string, exec: Executor = db) => {
    return await exec
        .select()
        .from(tasks)
        .where(
            and(eq(tasks.projectId, projectId), 
            isNull(tasks.completedAt)
        ));
}

export const updateTask = async (id: string, data: TaskUpdate, exec: Executor = db) => {
    return first(await exec
        .update(tasks)
        .set(data)
        .where(eq(tasks.id, id))
        .returning());
}

export const updateTasksByIds = async (ids: string[], data: TaskUpdate, exec: Executor = db) => {
    await exec
        .update(tasks)
        .set(data)
        .where(inArray(tasks.id, ids));
}

export const updateTasksBatch = (items: {id: string; data: TaskUpdate}[], exec: Executor = db) =>
    batchUpdate(tasks, tasks.id, items, exec);

export const updateTaskPosition = async (id: string, position: string, exec: Executor = db) => {
    return first(await exec
        .update(tasks)
        .set({position})
        .where(eq(tasks.id, id))
        .returning({id: tasks.id}));
}

export const setTaskCompleted = async (id: string, done: boolean, exec: Executor = db) => {
    await exec
        .update(tasks)
        .set({completedAt: done ? new Date() : null})
        .where(eq(tasks.id, id));
}

export const setTasksCompleted = async (ids: string[], done: boolean, exec: Executor = db) => {
    await exec
        .update(tasks)
        .set({completedAt: done ? new Date() : null})
        .where(inArray(tasks.id, ids));
}

export const deleteTaskById = async (id: string, exec: Executor = db) => {
    return first(await exec
        .delete(tasks)
        .where(eq(tasks.id, id))
        .returning());
}

export const deleteTasksByIds = async (ids: string[], exec: Executor = db) => {
    await exec
        .delete(tasks)
        .where(inArray(tasks.id, ids));
}