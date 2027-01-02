"use client";

import { useProjects } from "@/components/providers/projects-provider";
import { useTasks } from "@/components/providers/tasks-provider";
import { Project } from "@/db/schema/projects";
import { infoToast } from "../utils/toast";
import { positionAfter } from "../utils/position";
import { toast } from "sonner";
import duplicateProjectAction from "@/actions/projects/duplicate-project";
import moveProjectAction from "@/actions/projects/move-project";
import { trackMove } from "../utils/optimistic";

export default function useProjectActions() {
    const store = useProjects();
    const {addTasks} = useTasks();

    const moveProjectUp = (project: Project) => {
        const {id, name, position: from} = project;
        const to = store.moveProjectUp(id);
        if(to) {
            const move = {id, from, to, action: moveProjectAction, setPosition: store.setProjectPosition};
            trackMove("Project moved", name, move);
        }
    }

    const moveProjectDown = (project: Project) => {
        const {id, name, position: from} = project;
        const to = store.moveProjectDown(project.id);
        if(to) {
            const move = {id, from, to, action: moveProjectAction, setPosition: store.setProjectPosition};
            trackMove("Project moved", name, move);
        }
    }

    const duplicateProject = async (project: Project) => {
        const position = positionAfter(store.projects, project.id);
        const result = position && await duplicateProjectAction(project.id, position).catch(() => null);
        if(!result || !result.success) {
            toast.error("Could not duplicate the project");
            return;
        }

        store.addProject(result.project);
        addTasks(result.tasks);
        infoToast("Project duplicated", {description: project.name});
    }

    return {
        moveProjectUp,
        moveProjectDown,
        duplicateProject
    }
}