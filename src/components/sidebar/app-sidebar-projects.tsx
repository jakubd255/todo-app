"use client";

import { Plus } from "lucide-react";
import DialogLauncher from "../kit/dialog-launcher";
import { SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarMenu } from "../ui/sidebar";
import { useCallback, useState } from "react";
import ProjectFormDialog from "../main/projects/project-form-dialog";
import { useProjects } from "../providers/projects-provider";
import SidebarProjectLink from "../main/projects/sidebar-project-link";
import { useTasks } from "../providers/tasks-provider";
import { positionAfter } from "@/lib/utils/position";
import { toast } from "sonner";
import duplicateProjectAction from "@/actions/projects/duplicate-project";

export default function AppSidebarProjects() {
    const [open, setOpen] = useState(false);
    const {projects, addProject, moveProjectUp, moveProjectDown} = useProjects();
    const {addTasks} = useTasks();

    const duplicateProject = useCallback(async (id: string) => {
        const position = positionAfter(projects, id);
        if(!position) return toast.error("Could not duplicate the project");

        const result = await duplicateProjectAction(id, position);
        if(!result.success) return toast.error("Could not duplicate the project");

        addProject(result.project);
        addTasks(result.tasks);
    }, [projects, addProject, addTasks]);
    
    return(
        <SidebarGroup>
            <SidebarGroupLabel>
                Projects
            </SidebarGroupLabel>
            <SidebarGroupAction title="Add Project" onClick={() => setOpen(true)}>
                <Plus/>
            </SidebarGroupAction>
            <SidebarGroupContent>
                <SidebarMenu>
                    {projects.map((project, index) => (
                        <SidebarProjectLink
                            project={project}
                            isFirst={index === 0}
                            isLast={index === projects.length - 1}
                            onMoveUp={moveProjectUp}
                            onMoveDown={moveProjectDown}
                            onDuplicate={duplicateProject}
                            key={project.id}
                        />
                    ))}
                </SidebarMenu>
            </SidebarGroupContent>
            <DialogLauncher open={open} onOpenChange={setOpen}>
                <ProjectFormDialog/>
            </DialogLauncher>
        </SidebarGroup>
    );
}