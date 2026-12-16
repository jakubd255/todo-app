"use client";

import { Project } from "@/db/schema/projects";
import ActionsMenu, { MenuEntry } from "../kit/actions-menu";
import { MoreHorizontal, MoveDown, MoveUp, SquarePen, Trash2 } from "lucide-react";
import { SidebarMenuAction } from "../ui/sidebar";
import ProjectFormDialog from "../main/projects/project-form-dialog";
import DeleteProjectDialog from "../main/projects/delete-project-dialog";
import { memo } from "react";

export interface ProjectDropdownMenuProps {
    project: Project;
    isFirst: boolean;
    isLast: boolean;
    onMoveUp: (id: string) => void;
    onMoveDown: (id: string) => void;
}

export default memo(function ProjectDropdownMenu({project, isFirst, isLast, onMoveUp, onMoveDown}: ProjectDropdownMenuProps) {
    const entries: MenuEntry[] = [
        {
            icon: MoveUp,
            label: "Move up",
            onSelect: () => onMoveUp(project.id),
            disabled: isFirst
        },
        {
            icon: MoveDown,
            label: "Move down",
            onSelect: () => onMoveDown(project.id),
            disabled: isLast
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
});