"use client";

import { useTasks } from "@/components/providers/tasks-provider";
import { Task } from "@/db/schema/tasks";
import { undoToast } from "../utils/toast";
import completeTaskAction from "@/actions/tasks/complete-task";
import { toast } from "sonner";
import { positionAfter } from "../utils/position";
import duplicateTaskAction from "@/actions/tasks/duplicate-task";
import moveTaskAction from "@/actions/tasks/move-task";


export default function useTaskActions() {
    const {tasks, addTask, updateTask, moveTaskUp, moveTaskDown, setTaskPosition} = useTasks();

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

    return {
        moveTaskUp: moveUp,
        moveTaskDown: moveDown,
        setTaskDone: setDone,
        duplicateTask: duplicate
    }
}