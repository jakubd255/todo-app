"use client";

import moveTaskAction from "@/actions/tasks/move-task";
import { Task } from "@/db/schema/tasks";
import useOrderedList from "@/lib/hooks/use-ordered-list";
import { createContext, useContext, useMemo } from "react";

interface ContextValueType {
    tasks: Task[];
}

type MoveTask = (id: string, isVisible?: (task: Task) => boolean) => void;

type ContextType = {
    tasks: Task[];
    addTask: (tasks: Task) => void;
    addTasks: (tasks: Task[]) => void;
    updateTask: (id: string, patch: Partial<Task>) => void;
    deleteTask: (id: string) => void;
    deleteTasksByProject: (projectId: string) => void;
    moveTaskUp: MoveTask;
    moveTaskDown: MoveTask;
}

const TasksContext = createContext<ContextType | undefined>(undefined);

const taskGroup = (task: Task) => task.projectId ?? "inbox";

export const TasksProvider = ({children, value}: React.PropsWithChildren<{value: ContextValueType}>) => {
    const {items, add, addMany, update, remove, removeWhere, moveUp, moveDown} = useOrderedList(value.tasks, moveTaskAction, taskGroup);

    const contextValue = useMemo(() => ({
        tasks: items,
        addTask: add,
        addTasks: addMany,
        updateTask: update,
        deleteTask: remove,
        deleteTasksByProject: (projectId: string) => removeWhere(t => t.projectId === projectId),
        moveTaskUp: moveUp,
        moveTaskDown: moveDown
    }), [items, add, update, remove, moveUp, moveDown]);
    
    return(
        <TasksContext.Provider value={contextValue}>
            {children}
        </TasksContext.Provider>
    );
}

export const useTasks = () => {
    const context = useContext(TasksContext);
    if (context === undefined) {
        throw new Error("useTasks must be used within TasksProvider");
    }
    return context;
}