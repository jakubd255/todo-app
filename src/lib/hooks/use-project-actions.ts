"use client";

import { useProjects } from "@/components/providers/projects-provider";
import { useTasks } from "@/components/providers/tasks-provider";
import { Project } from "@/db/schema/projects";
import { undoToast } from "../utils/toast";
import { positionAfter } from "../utils/position";
import { toast } from "sonner";
import duplicateProjectAction from "@/actions/projects/duplicate-project";
import moveProjectAction from "@/actions/projects/move-project";

export default function useProjectActions() {
    const {projects, addProject, moveProjectUp, moveProjectDown, setProjectPosition} = useProjects();
    const {addTasks} = useTasks();

    const saveMove = async (id: string, position: string, previous: string) => {
        const {success} = await moveProjectAction(id, position);
        if(!success) setProjectPosition(id, previous, position);
    }

    const moveUp = (project: Project) => {
        const {id, name, position} = project;
        const newPosition = moveProjectUp(id);
        if(!newPosition) return;

        saveMove(id, newPosition, position);

        undoToast("Project moved", {
            id: `project-moved-${project.id}`,
            description: name,
            onUndo: () => {
                if(setProjectPosition(id, position, newPosition)) saveMove(id, position, newPosition);
            }
        });
    }

    const moveDown = (project: Project) => {
        const {id, name, position} = project;
        const newPosition = moveProjectDown(id);
        if(!newPosition) return;

        saveMove(id, newPosition, position);

        undoToast("Task moved", {
            id: `project-moved-${project.id}`,
            description: name,
            onUndo: () => {
                if(setProjectPosition(id, position, newPosition)) saveMove(id, position, newPosition);
            }
        });
    }

    const duplicate = async (project: Project) => {
        const position = positionAfter(projects, project.id);
        if(!position) {
            toast.error("Could not duplicate the project");
            return;
        }

        const result = await duplicateProjectAction(project.id, position);
        if(!result.success) {
            toast.error("Could not duplicate the project");
            return;
        }

        addProject(result.project);
        addTasks(result.tasks);
    }

    return {
        moveProjectUp: moveUp,
        moveProjectDown: moveDown,
        duplicateProject: duplicate
    }
}