"use client";

import { Project } from "@/db/schema/projects";
import useOrderedList from "@/lib/hooks/use-ordered-list";
import { createContext, useContext, useMemo } from "react";

interface ContextValueType {
    projects: Project[];
}

type ContextType = {
    projects: Project[];
    addProject: (project: Project) => void;
    updateProject: (id: string, patch: Partial<Project>) => void;
    deleteProject: (id: string) => void;
    moveProjectUp: (id: string) => string | null;
    moveProjectDown: (id: string) => string | null;
    setProjectPosition: (id: string, position: string, expected?: string) => boolean;
};

const ProjectsContext = createContext<ContextType | undefined>(undefined);

export const ProjectsProvider = ({children, value}: React.PropsWithChildren<{value: ContextValueType}>) => {
    const {items, add, update, remove, moveUp, moveDown, setPosition} = useOrderedList(value.projects);

    const contextValue = useMemo(() => ({
        projects: items,
        addProject: add,
        updateProject: update,
        deleteProject: remove,
        moveProjectUp: moveUp,
        moveProjectDown: moveDown,
        setProjectPosition: setPosition
    }), [items, add, update, remove, moveUp, moveDown, setPosition]);
    
    return(
        <ProjectsContext.Provider value={contextValue}>
            {children}
        </ProjectsContext.Provider>
    );
}

export const useProjects = () => {
    const context = useContext(ProjectsContext);
    if (context === undefined) {
        throw new Error("useProjects must be used within ProjectsProvider");
    }
    return context;
}