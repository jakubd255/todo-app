"use client";

import { Project } from "@/db/schema/projects";
import ActionsMenu, { MenuEntry } from "../kit/actions-menu";
import { MoreHorizontal, MoveDown, MoveUp, SquarePen, Trash2 } from "lucide-react";
import { SidebarMenuAction } from "../ui/sidebar";
import ProjectFormDialog from "../main/projects/project-form-dialog";
import DeleteProjectDialog from "../main/projects/delete-project-dialog";
import { useProjects } from "../providers/projects-provider";

export default function ProjectDropdownMenu({project}: {project: Project}) {
    const {projects, moveProjectUp, moveProjectDown} = useProjects();
    const index = projects.findIndex(p => p.id === project.id);

    const entries: MenuEntry[] = [
        {
            icon: MoveUp,
            label: "Move up",
            onSelect: () => moveProjectUp(project.id),
            disabled: index === 0
        },
        {
            icon: MoveDown,
            label: "Move down",
            onSelect: () => moveProjectDown(project.id),
            disabled: index === projects.length - 1
        },
        {separator: true},
        {
            icon: SquarePen,
            label: "Edit project",
            dialog: <ProjectFormDialog project={project}/>
        },
        {
            icon: Trash2,
            label: "Delete project",
            destructive: true,
            dialog: <DeleteProjectDialog project={project}/>
        }
    ];

    return(
        <ActionsMenu
            entries={entries}
            trigger={(
                <SidebarMenuAction>
                    <MoreHorizontal/>
                </SidebarMenuAction>
            )}
            bare
        />
    );
}