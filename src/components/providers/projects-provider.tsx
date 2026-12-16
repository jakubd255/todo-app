"use client";

import moveProjectAction from "@/actions/projects/move-project";
import { Project } from "@/db/schema/projects";
import { generateKeyBetween } from "fractional-indexing";
import { createContext, useContext, useState } from "react";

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

    const moveProject = async (id: string, toIndex: number) => {
        const moving = projects.find(p => p.id === id);
        if(!moving) return;

        const others = projects.filter(p => p.id !== id);

        let position: string;
        try {
            position = generateKeyBetween(others[toIndex - 1]?.position ?? null, others[toIndex]?.position ?? null);
        } 
        catch {
            return;
        }

        const snapshot = projects;
        setProjects([...others.slice(0, toIndex), {...moving, position}, ...others.slice(toIndex)]);

        const result = await moveProjectAction(id, position);
        if(!result.success) setProjects(snapshot);
    }

    const moveProjectUp = (id: string) => {
        const i = projects.findIndex(p => p.id === id);
        if(i > 0) moveProject(id, i - 1);
    }

    const moveProjectDown = (id: string) => {
        const i = projects.findIndex(p => p.id === id);
        if(i !== -1 && i < projects.length - 1) moveProject(id, i + 1);
    }
    
    return(
        <ProjectsContext.Provider value={{
            projects,
            addProject,
            updateProject,
            deleteProject,
            moveProjectUp,
            moveProjectDown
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