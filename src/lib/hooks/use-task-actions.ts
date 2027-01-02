"use client";

import { useTasks } from "@/components/providers/tasks-provider";
import { Task } from "@/db/schema/tasks";
import { infoToast, undoToast } from "../utils/toast";
import { toast } from "sonner";
import moveTaskAction from "@/actions/tasks/move-task";
import { getDateLabel, parseDate } from "../utils/date";
import { useProjects } from "@/components/providers/projects-provider";
import { TaskQuickPatch } from "@/components/main/tasks/task-quick-actions";
import { trackMove } from "../utils/optimistic";
import { countTasks, hasChanges, previousValues } from "../utils/task-patch";
import {
    persistCopies, persistCopy, persistDeleteMany,
    persistDone, persistDoneMany, persistPatch,
    persistPatches, reportBulk, reportUpdate
} from "../utils/task-requests";

const BULK_TOAST_ID = "bulk-update";

export default function useTaskActions() {
    const store = useTasks();
    const {projects} = useProjects();

    const moveTaskUp = (task: Task, isVisible?: (task: Task) => boolean) => {
        const {id, title, position: from} = task;
        const to = store.moveTaskUp(id, isVisible);
        if(to) {
            const move = {id: id, from: from, to, action: moveTaskAction, setPosition: store.setTaskPosition};
            trackMove("Task moved", title, move);
        }
    }

    const moveTaskDown = (task: Task, isVisible?: (task: Task) => boolean) => {
        const {id, title, position: from} = task;
        const to = store.moveTaskDown(id, isVisible);
        if(to) {
            const move = {id: id, from: from, to, action: moveTaskAction, setPosition: store.setTaskPosition};
            trackMove("Task moved", title, move);
        }
    }

    const update = async (task: Task, patch: TaskQuickPatch, message: string) => {
        if(!hasChanges(task, patch)) return;

        const previous = previousValues(task, patch);
        const toastId = `task-updated-${Object.keys(patch).join("-")}-${task.id}`;

        undoToast(message, {
            id: toastId,
            description: task.title,
            onUndo: async () => {
                const undo = await persistPatch(store, task.id, previous, patch);
                reportUpdate(undo, toastId);
            }
        });

        const update = await persistPatch(store, task.id, patch, previous);
        reportUpdate(update, toastId);
    }

    const updateTaskDate = (task: Task, dueDate: string | null) => {
        const date = dueDate ? parseDate(dueDate) : undefined;
        const message = date ? `Date updated to ${getDateLabel(date)}` : "Date updated";
        return update(task, {dueDate}, message);
    }

    const updateTaskPriority = (task: Task, priority: number) =>
        update(task, {priority}, "Priority updated");

    const updateTaskProject = (task: Task, projectId: string | null) => {
        const project = projects.find(p => p.id === projectId);
        const message = `Task moved to ${project?.name ?? "Inbox"}`;
        return update(task, {projectId: projectId || null}, message);
    }

    const setTaskDone = async (task: Task, done: boolean) => {
        if(done) {
            undoToast("Task completed", {
                id: `task-completed-${task.id}`,
                description: task.title,
                onUndo: () => setTaskDone({...task, completedAt: new Date()}, false)
            });
        }

        const update = await persistDone(store, task, done);
        if(!update) toast.error("Could not update the task");
    }

    const duplicateTask = async (task: Task) => {
        const copy = await persistCopy(store, task);
        if(!copy) {
            toast.error("Could not duplicate the task");
            return;
        }
        infoToast("Task duplicated", {description: task.title});
    }

    const updateTasks = async (list: Task[], patch: TaskQuickPatch, message: string) => {
        const changes = list
            .filter(task => hasChanges(task, patch))
            .map(task => ({id: task.id, next: patch, previous: previousValues(task, patch)}));
        if(!changes.length) return;

        const reversed = changes.map(({id, next, previous}) => ({id, next: previous, previous: next}));

        undoToast(message, {
            id: BULK_TOAST_ID,
            description: `${countTasks(changes.length)} updated`,
            onUndo: async () => {
                const undo = await persistPatches(store, reversed);
                reportBulk(undo, "Could not undo the changes")
            }
        });

        const update = await persistPatches(store, changes);
        reportBulk(update, "Could not update the tasks");
    }

    const setTasksDone = async (list: Task[], done: boolean, withUndo = true) => {
        const targets = list.filter(task => !!task.completedAt !== done);
        if(!targets.length) return;

        if(withUndo) {
            undoToast(done ? "Tasks completed" : "Tasks reopened", {
                id: BULK_TOAST_ID,
                description: `${countTasks(targets.length)} updated`,
                onUndo: () => setTasksDone(targets.map(task => ({...task, completedAt: done ? new Date() : null})), !done, false)
            });
        }

        const update = await persistDoneMany(store, targets, done);
        reportBulk(update, "Could not update the tasks");
    }

    const duplicateTasks = async (list: Task[]) => {
        const duplicate = await persistCopies(store, list);
        if(!duplicate) {
            toast.error("Could not duplicate the tasks");
            return;
        }
        infoToast("Tasks duplicated", {description: `${countTasks(list.length)} duplicated`});
    }

    const deleteTasks = async (list: Task[]) => {
        const remove = await persistDeleteMany(store, list);
        reportBulk(remove, "Could not delete the tasks");
    }

    return {
        moveTaskUp,
        moveTaskDown,
        setTaskDone,
        duplicateTask,
        updateTaskDate,
        updateTaskPriority,
        updateTaskProject,
        updateTasks,
        setTasksDone,
        duplicateTasks,
        deleteTasks
    }
}