"use client";

import { useTasks } from "@/components/providers/tasks-provider";
import { Task } from "@/db/schema/tasks";
import { undoToast } from "../utils/toast";
import completeTaskAction from "@/actions/tasks/complete-task";
import { toast } from "sonner";
import { positionAfter } from "../utils/position";
import duplicateTaskAction from "@/actions/tasks/duplicate-task";
import moveTaskAction from "@/actions/tasks/move-task";
import patchTaskAction from "@/actions/tasks/patch-task";
import { getDateLabel, parseDate } from "../utils/date";
import { useProjects } from "@/components/providers/projects-provider";
import { TaskQuickPatch } from "@/components/main/tasks/task-quick-actions";


export default function useTaskActions() {
    const {tasks, addTask, updateTask, moveTaskUp, moveTaskDown, setTaskPosition} = useTasks();
    const {projects} = useProjects();

    const saveMove = async (id: string, position: string, previous: string) => {
        const {success} = await moveTaskAction(id, position);
        if(!success) setTaskPosition(id, previous, position);
    }

    const moveUp = (task: Task, isVisible?: (task: Task) => boolean) => {
        const {id, title, position} = task;
        const newPosition = moveTaskUp(id, isVisible);
        if(!newPosition) return;

        saveMove(id, newPosition, position);

        undoToast("Task moved", {
            id: `task-moved-${task.id}`,
            description: title,
            onUndo: () => {
                if(setTaskPosition(id, position, newPosition)) saveMove(id, position, newPosition);
            }
        });
    }

    const moveDown = (task: Task, isVisible?: (task: Task) => boolean) => {
        const {id, title, position} = task;
        const newPosition = moveTaskDown(id, isVisible);
        if(!newPosition) return;

        saveMove(id, newPosition, position);

        undoToast("Task moved", {
            id: `task-moved-${task.id}`,
            description: title,
            onUndo: () => {
                if(setTaskPosition(id, position, newPosition)) saveMove(id, position, newPosition);
            }
        });
    }

    const setDone = async (task: Task, done: boolean) => {
        const completedAt = done ? new Date() : null;
        updateTask(task.id, {completedAt});

        if(done) {
            undoToast("Task completed", {
                id: `task-completed-${task.id}`,
                description: task.title,
                onUndo: () => setDone({...task, completedAt}, false)
            });
        }

        const result = await completeTaskAction(task.id, done);
        if(!result.success) {
            updateTask(task.id, {completedAt: task.completedAt});
            toast.error("Could not update the task");
        }
    }

    const duplicate = async (task: Task) => {
        const siblings = tasks.filter(t => t.projectId === task.projectId);
        const position = positionAfter(siblings, task.id);

        if(!position) {
            toast.error("Could not duplicate the task");
            return;
        }

        const result = await duplicateTaskAction(task.id, position);
        if(!result.success) {
            toast.error("Could not duplicate the task");
            return;
        }

        addTask(result.task);
    }

    const save = async (task: Task, next: TaskQuickPatch, previous: TaskQuickPatch, toastId: string) => {
        updateTask(task.id, next);

        const result = await patchTaskAction({id: task.id, ...next});
        if(!result.success) {
            updateTask(task.id, previous);
            toast.dismiss(toastId);
            toast.error("Could not update the task");
        }
    }

    const updateTaskDate = (task: Task, dueDate: string | null, disableToast = false) => {
        const prevDate = task.dueDate;
        if(dueDate === prevDate) return;

        const toastId = `task-updated-date-${task.id}`;
        const date = dueDate ? parseDate(dueDate) : undefined;

        const message = date ? `Date updated to ${getDateLabel(date)}` : "Date updated";
        if(!disableToast) undoToast(message, {
            id: toastId,
            description: task.title,
            onUndo: () => updateTaskDate({...task, dueDate}, prevDate, true)
        });

        return save(task, {dueDate}, {dueDate: prevDate}, toastId);
    }

    const updateTaskPriority = (task: Task, priority: number, disableToast = false) => {
        const prevPriority = task.priority;
        if(priority === prevPriority) return;

        const toastId = `task-updated-priority-${task.id}`;

        if(!disableToast) undoToast("Priority updated", {
            id: toastId,
            description: task.title,
            onUndo: () => updateTaskPriority({...task, priority}, prevPriority, true)
        });

        return save(task, {priority}, {priority: prevPriority}, toastId);
    }

    const updateTaskProject = (task: Task, projectId: string | null, disableToast = false) => {
        const nextProjectId = projectId || null;
        const prevProjectId = task.projectId;
        if(nextProjectId === prevProjectId) return;

        const toastId = `task-updated-project-${task.id}`;
        const project = projects.find(p => p.id === nextProjectId);

        if(!disableToast) undoToast(project ? `Task moved to ${project.name}` : "Task moved to Inbox", {
            id: toastId,
            description: task.title,
            onUndo: () => updateTaskProject({...task, projectId: nextProjectId}, prevProjectId, true)
        });

        return save(task, {projectId: nextProjectId}, {projectId: prevProjectId}, toastId);
    }

    return {
        moveTaskUp: moveUp,
        moveTaskDown: moveDown,
        setTaskDone: setDone,
        duplicateTask: duplicate,
        updateTaskDate,
        updateTaskPriority,
        updateTaskProject
    }
}