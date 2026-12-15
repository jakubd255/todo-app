"use client";

import { Plus } from "lucide-react";
import DialogLauncher from "../kit/dialog-launcher";
import { SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarMenu } from "../ui/sidebar";
import { useState } from "react";
import ProjectFormDialog from "../main/projects/project-form-dialog";
import { useProjects } from "../providers/projects-provider";
import SidebarProjectLink from "./sidebar-project-link";

export default function AppSidebarProjects() {
    const [open, setOpen] = useState(false);
    const {projects} = useProjects();
    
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
                    {projects.map(project => (
                        <SidebarProjectLink project={project} key={project.id}/>
                    ))}
                </SidebarMenu>
            </SidebarGroupContent>
            <DialogLauncher open={open} onOpenChange={setOpen}>
                <ProjectFormDialog/>
            </DialogLauncher>
        </SidebarGroup>
    );
}