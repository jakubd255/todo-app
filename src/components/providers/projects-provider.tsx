"use client";

import moveProjectAction from "@/actions/projects/move-project";
import { Project } from "@/db/schema/projects";
import useOrderedList from "@/lib/hooks/use-ordered-list";
import { createContext, useContext } from "react";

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
    const list = useOrderedList(value.projects, moveProjectAction);
    
    return(
        <ProjectsContext.Provider value={{
            projects: list.items,
            addProject: list.add,
            updateProject: list.update,
            deleteProject: list.remove,
            moveProjectUp: list.moveUp,
            moveProjectDown: list.moveDown,
        }}>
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