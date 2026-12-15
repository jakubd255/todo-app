"use client";

import { Project } from "@/db/schema/projects";
import { createContext, useContext, useState } from "react";

interface ContextValueType {
    projects: Project[];
}

type ContextType = {
    projects: Project[];
    addProject: (project: Project) => void;
    updateProject: (id: string, patch: Partial<Project>) => void;
    deleteProject: (id: string) => void;
};

const ProjectsContext = createContext<ContextType | undefined>(undefined);

export const ProjectsProvider = ({children, value}: React.PropsWithChildren<{value: ContextValueType}>) => {
    const [projects, setProjects] = useState(value.projects);

    const addProject = (project: Project) => {
        setProjects(prev => [...prev, project]);
    }

    const updateProject = (id: string, patch: Partial<Project>) => {
        setProjects(prev => prev.map(p => (p.id === id ? {...p, ...patch} : p)));
    }

    const deleteProject = (id: string) => {
        setProjects(prev => prev.filter(p => p.id !== id));
    }
    
    return(
        <ProjectsContext.Provider value={{projects, addProject, updateProject, deleteProject}}>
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