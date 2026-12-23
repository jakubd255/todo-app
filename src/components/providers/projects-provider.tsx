"use client";

import moveProjectAction from "@/actions/projects/move-project";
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
    moveProjectUp: (id: string) => void;
    moveProjectDown: (id: string) => void;
};

const ProjectsContext = createContext<ContextType | undefined>(undefined);

export const ProjectsProvider = ({children, value}: React.PropsWithChildren<{value: ContextValueType}>) => {
    const {items, add, update, remove, moveUp, moveDown} = useOrderedList(value.projects, moveProjectAction);

    const contextValue = useMemo(() => ({
        projects: items,
        addProject: add,
        updateProject: update,
        deleteProject: remove,
        moveProjectUp: moveUp,
        moveProjectDown: moveDown
    }), [items, add, update, remove, moveUp, moveDown]);
    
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