"use client";

import { Task } from "@/db/schema/tasks";
import useOrderedList from "@/lib/hooks/use-ordered-list";
import { createContext, useContext, useMemo } from "react";

interface ContextValueType {
    tasks: Task[];
}

type MoveTask = (id: string, isVisible?: (task: Task) => boolean) => string | null;

type ContextType = {
    tasks: Task[];
    addTask: (tasks: Task) => void;
    addTasks: (tasks: Task[]) => void;
    updateTask: (id: string, patch: Partial<Task>) => void;
    deleteTask: (id: string) => void;
    deleteTasksByProject: (projectId: string) => void;
    moveTaskUp: MoveTask;
    moveTaskDown: MoveTask;
    setTaskPosition: (id: string, position: string, expected?: string) => boolean;
}

const TasksContext = createContext<ContextType | undefined>(undefined);

const taskGroup = (task: Task) => task.projectId ?? "inbox";

export const TasksProvider = ({children, value}: React.PropsWithChildren<{value: ContextValueType}>) => {
    const {items, add, addMany, update, remove, removeWhere, moveUp, moveDown, setPosition} = useOrderedList(value.tasks, taskGroup);

    const contextValue = useMemo(() => ({
        tasks: items,
        addTask: add,
        addTasks: addMany,
        updateTask: update,
        deleteTask: remove,
        deleteTasksByProject: (projectId: string) => removeWhere(t => t.projectId === projectId),
        moveTaskUp: moveUp,
        moveTaskDown: moveDown,
        setTaskPosition: setPosition
    }), [items, add, update, remove, moveUp, moveDown, setPosition]);
    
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