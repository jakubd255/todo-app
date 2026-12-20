"use client";

import { Project } from "@/db/schema/projects";
import ActionsMenu, { MenuEntry } from "../kit/actions-menu";
import { CopyPlus, MoreHorizontal, MoveDown, MoveUp, SquarePen, Trash2 } from "lucide-react";
import { SidebarMenuAction } from "../ui/sidebar";
import ProjectFormDialog from "../main/projects/project-form-dialog";
import DeleteProjectDialog from "../main/projects/delete-project-dialog";
import { memo } from "react";
import { cn } from "@/lib/utils/cn";

export interface ProjectDropdownMenuProps {
    project: Project;
    isFirst: boolean;
    isLast: boolean;
    onMoveUp: (id: string) => void;
    onMoveDown: (id: string) => void;
    onDuplicate: (id: string) => void;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}

export default memo(function ProjectDropdownMenu({project, isFirst, isLast, onMoveUp, onMoveDown, onDuplicate, open, onOpenChange}: ProjectDropdownMenuProps) {
    const entries: MenuEntry[] = [
        {
            icon: MoveUp,
            label: "Move project up",
            onSelect: () => onMoveUp(project.id),
            disabled: isFirst
        },
        {
            icon: MoveDown,
            label: "Move project down",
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
            icon: CopyPlus,
            label: "Duplicate project",
            onSelect: () => onDuplicate(project.id)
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
            open={open}
            onOpenChange={onOpenChange}
            trigger={(
                <SidebarMenuAction className={cn(
                    "opacity-0 transition-opacity group-hover/project:opacity-100",
                    "group-data-[menu-open=true]/project:opacity-100",
                    "group-data-[menu-open=true]/project:bg-sidebar-accent",
                    "group-data-[menu-open=true]/project:text-sidebar-accent-foreground",
                    "cursor-pointer"
                )}>
                    <MoreHorizontal/>
                </SidebarMenuAction>
            )}
            bare
        />
    );
});